import { TOKEN_DECIMALS } from "./consts";
import { connection } from "./config";
import { Keypair, 
    SystemProgram, 
    PublicKey, 
} from "@solana/web3.js";
import { 
    ExtensionType,
    TOKEN_PROGRAM_ID,
    TOKEN_2022_PROGRAM_ID,
    MINT_SIZE, 
    getMintLen,
    createInitializeTransferFeeConfigInstruction,
    createInitializeMetadataPointerInstruction,
    AuthorityType, 
    getMinimumBalanceForRentExemptMint, 
    createInitializeMintInstruction, 
    getAssociatedTokenAddress, 
    createAssociatedTokenAccountInstruction, 
    createAssociatedTokenAccountIdempotent,
    createMintToInstruction, 
    createSetAuthorityInstruction
} from "@solana/spl-token";
import { createInitializeInstruction, pack, TokenMetadata } from "@solana/spl-token-metadata";
import { createCreateMetadataAccountV3Instruction, 
    PROGRAM_ID, 
} from "@metaplex-foundation/mpl-token-metadata";
import { AnchorWallet, WalletContextState } from "@solana/wallet-adapter-react";
import { uploadMetadata } from "../api/token";
import { TokenCreationForm } from '../types';


const createMint = async(
    mintAuthority: PublicKey | null, 
    mint: PublicKey | null,
    freezeAuthority: PublicKey | null, 
    decimals: number,
    feeConfigAuthority: PublicKey,
    withdrawWithheldAuthority: PublicKey,
    feeBasisPoints: number,
    maxFee: bigint,
    tokenMetadata: TokenMetadata
) => {
    const extensions = [
        ExtensionType.TransferFeeConfig,
        ExtensionType.MetadataPointer
    ];

    const mintLen = getMintLen(extensions);
    const metadataExtension = /* TYPE_SIZE */ 2 + /* LENGTH_SIZE */ 2;
    const metadataLen = pack(tokenMetadata).length;
    const mintLamports = await connection.getMinimumBalanceForRentExemption(mintLen + metadataExtension + metadataLen);

    const ixs = [
        SystemProgram.createAccount({
            fromPubkey: mintAuthority, 
            newAccountPubkey: mint, 
            space: mintLen, 
            lamports: mintLamports,
            programId: TOKEN_2022_PROGRAM_ID
        }),
        createInitializeTransferFeeConfigInstruction(
            mint,
            feeConfigAuthority,
            withdrawWithheldAuthority,
            feeBasisPoints,
            maxFee,
            TOKEN_2022_PROGRAM_ID
        ),
        createInitializeMetadataPointerInstruction(
            mint,
            mintAuthority,
            mint,
            TOKEN_2022_PROGRAM_ID
        ),
        createInitializeMintInstruction(
            mint, 
            decimals, 
            mintAuthority, 
            freezeAuthority, 
            TOKEN_2022_PROGRAM_ID
        )
    ];

    return { ixs };
};

const createMetadata = async (
    mint: PublicKey,
    mintAuthority: PublicKey,
    updateAuthority: PublicKey,
    tokenMetadata: TokenMetadata
) => {
    console.log(`Creating metadata with mint ${mint}...`);

    try {
        // transaction to create metadata account
        const ix = createInitializeInstruction({
            programId: TOKEN_2022_PROGRAM_ID,
            metadata: mint,
            updateAuthority: updateAuthority,
            mint: mint,
            mintAuthority: mintAuthority,
            name: tokenMetadata.name,
            symbol: tokenMetadata.symbol,
            uri: tokenMetadata.uri
        });

        return ix;
    } catch (err: any) {
        console.error('createMetadata error:', err.message);
        throw new Error(`createMetadata error: ${err.message}`);
    }
};

const mintToken = async(mint: PublicKey, mintAuthority: PublicKey, mintAmount: bigint, decimals: number) => {
    // console.log(`Minting tokens with mint ${mint} amount ${mintAmount}...`);

    const tokenAta = await getAssociatedTokenAddress(mint, mintAuthority, false, TOKEN_2022_PROGRAM_ID);

    let ixs = [
        createAssociatedTokenAccountInstruction(
            mintAuthority, 
            tokenAta, 
            mintAuthority, 
            mint,
            TOKEN_2022_PROGRAM_ID
        ), 
        createMintToInstruction(
            mint, 
            tokenAta, 
            mintAuthority, 
            mintAmount * BigInt(10 ** decimals),
            undefined,
            TOKEN_2022_PROGRAM_ID
        )
    ];

    return ixs;
}

const uploadMetadataOnPinata = async (
    formData: TokenCreationForm
) => {
    const metadata = {
        name: formData.tokenName,
        symbol: formData.tokenTicker,
        description: formData.tokenDescription,
        website: formData.tokenWebsite,
        twitter: formData.tokenTwitter,
        telegram: formData.tokenTelegram,
        totalsupply: formData.totalSupply,
        decimal: Number(formData.decimals)
    };

    const {imageUrl, metadataUri} = await uploadMetadata(formData.tokenImageFile, metadata);
    if (!imageUrl || !metadataUri)
        throw new Error("Failed to upload metadata!");

    return {imageUrl, metadataUri};
};

const revokeMintAuthority = async(mint: PublicKey, mintAuthority: PublicKey) => {
    // console.log(`Revoking mintAuthority of token ${mint}...`);

    const ix = createSetAuthorityInstruction(mint, 
        mintAuthority, 
        AuthorityType.MintTokens, 
        null,
        [],
        TOKEN_2022_PROGRAM_ID
    );

    return ix;
};

const revokeUpdateAuthority = async(mint: PublicKey, updateAuthority: PublicKey) => {
    // console.log(`Revoking updateAuthority of token ${mint}...`);

    const ix = createSetAuthorityInstruction(mint, 
        updateAuthority, 
        AuthorityType.MetadataPointer, 
        null,
        [],
        TOKEN_2022_PROGRAM_ID
    );

    return ix;
};

export const createToken = async(walletCtx: AnchorWallet, formData: TokenCreationForm) => {
    // console.log(`${walletCtx.publicKey.toBase58()} is creating a new token with name: '${name}', ticker: '${ticker}', description: '${description}'`);
    // console.log(`  website: '${websiteLink}', twitterLink: '${twitterLink}', telegramLink: '${tgLink}'...`);

    if (!walletCtx.publicKey)
        throw new Error("Wallet not connected!");

    try {
        let createIxs = [];
        
        const mintKeypair = Keypair.generate();
        // console.log("Creating token...");
        /* Step 1 - Upload metadata on pinata */
        const {imageUrl, metadataUri} = await uploadMetadataOnPinata(
            formData
        );
        console.log('imageUrl:', imageUrl);
        console.log('metadataUri:', metadataUri);

        // on-chain metadata format
        const tokenMetadata = {
            updateAuthority: walletCtx.publicKey,
            mint: mintKeypair.publicKey,
            name: formData.tokenName,
            symbol: formData.tokenTicker,
            uri: metadataUri,
            additionalMetadata: [] as (readonly [string, string])[]
        };
        console.log('tokenMetadata:', tokenMetadata);

        /* Step 2 - Create mint (feeAuthority disabled) */
        const { ixs: createMintIxs } = await createMint(
            walletCtx.publicKey,
            mintKeypair.publicKey,
            formData.revokeFreezeAuth ? null : walletCtx.publicKey,
            Number(formData.decimals),
            walletCtx.publicKey,
            walletCtx.publicKey,
            Math.max(0, Math.min(10000, parseInt((Number(formData.tradingFee) * 100).toString()))), // Clamp between 0-10000 basis points
            BigInt(10000000 * Math.pow(10, Number(formData.decimals))), // Reasonable max fee
            tokenMetadata
        );
        createIxs.push(...createMintIxs);
        console.log('  mint instructions:', createMintIxs);
        console.log('  mint:', mintKeypair.publicKey.toBase58());

        // Create metadata
        const createMetadataIx = await createMetadata(
            mintKeypair.publicKey,
            walletCtx.publicKey, // mintAuthority
            walletCtx.publicKey, // updateAuthority
            tokenMetadata
        );
        createIxs.push(createMetadataIx);
        
        /* Step 3 - Mint tokens to owner */
        const mintIxs = await mintToken(
            mintKeypair.publicKey, 
            walletCtx.publicKey, 
            BigInt(formData.totalSupply), 
            Number(formData.decimals)
        );
        createIxs = [...createIxs, ...mintIxs];
        console.log('  mint token instructions:', mintIxs);
        console.log('  minted tokens to owner');

        if (formData.revokeMintAuth) {
            /* Step 4 - Revoke mintAuthority */
            const revokeIx = await revokeMintAuthority(mintKeypair.publicKey, walletCtx.publicKey);
            createIxs.push(revokeIx);
            console.log('  revoke mint authority instruction:', revokeIx);
            console.log('  revoked mintAuthority');
        }

        if (formData.revokeUpdateAuth) {
            /* Step 5 - Revoke updateAuthority */
            const revokeIx = await revokeUpdateAuthority(mintKeypair.publicKey, walletCtx.publicKey);
            createIxs.push(revokeIx);
            // console.log('  revoked updateAuthority');
        }

        console.log('  Final createIxs count:', createIxs.length);
        console.log('  Final createIxs:', createIxs);
        return { mintKeypair, imageUrl, createIxs };
    } catch (err) {
        console.error(`Failed to create token: ${err}`);
        if (err instanceof Error) {
            throw new Error(`Failed to create token: ${err.message}`);
        } else {
            throw new Error(String(err));
        }
    }
};
