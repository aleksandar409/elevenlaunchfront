/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_PUBLIC_BACKEND_URL: string;
    readonly VITE_PUBLIC_UPLOADS_URL; string;
    readonly VITE_PUBLIC_SOCKET_URL: string;
    readonly VITE_PUBLIC_AVATAR_URL: string;
    readonly VITE_PUBLIC_AVATAR_UPLOAD_URL: string;
    readonly VITE_API_URL: string;
    readonly VITE_PUBLIC_IS_MAINNET: string;
    readonly VITE_PUBLIC_IMAGE_URL: string;
    readonly VITE_PUBLIC_IMAGE_UPLOAD_URL: string;
    readonly VITE_ADMIN_ADDRESS: string;
    readonly VITE_FEE_ADDRESS: string;
    readonly VITE_VAULT_ADDRESS: string;
    readonly VITE_ITEMS_PER_PAGE: number;
    readonly VITE_PUBLIC_IMG_UPLOAD_URL: string;
    readonly VITE_FEE_PRE_DIV: number;
    readonly VITE_PUMPFUN_PROGRAM_ID: string;
    readonly VITE_MAINSTATE_PREFIX_SEED: string;
    readonly VITE_POOLSTATE_PREFIX_SEED: string;
    readonly VITE_USER_INFO_SEED: string;
    readonly VITE_VAULT_SEED: string;
    readonly VITE_TOKEN_DECIMALS: number;
    readonly VITE_DATATYPE_LASTTOKEN: string;
    readonly VITE_DATATYPE_LASTTRADE: string;
    readonly VITE_RPC_MAINNET: string;
    readonly VITE_RPC_DEVNET: string;
}
  
interface ImportMeta {
    readonly env: ImportMetaEnv;
}