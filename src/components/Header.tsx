import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { UserCircleIcon } from "@heroicons/react/20/solid";
import { useLogin } from "../hooks/auth/useLogin";
import { useLogout } from "../hooks/auth/useLogout";
import useIsMounted from "./useIsMounted";
import DialogModal from "./dialogModal";
import { useContract } from "../contexts/ContractContext";
import { getUserInfo, getCouponInfoByWallet } from "../api/user";
import Logo from "./ui/logo";

export const Header = () => {
  const navigate = useNavigate();
  const wallet = useAnchorWallet();
  const { login } = useLogin();
  const { logout } = useLogout();

  const mounted = useIsMounted();
  // @ts-ignore
  const { getOwnerAddress } = useContract();

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [contractOwnerAddress, setContractOwnerAddress] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isInfluencer, setIsInfluencer] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      // console.log("checkLogin ::::: ")
      try {
        if (wallet?.publicKey?.toBase58()) {
          const ipaddress = await getClientIp();
          login(wallet?.publicKey.toBase58(), ipaddress);
        }
        if (!wallet) logout();
      } catch (error) {
        console.error("Error during checkLogin:", error);
      }
    }

    const initialize = async () => {
      // console.log("INITIALIZE ::::: ")
      try {
        if (wallet?.publicKey?.toBase58()) {
          const contractOwner = await getOwnerAddress();
          if (contractOwner) {
            setContractOwnerAddress(contractOwner.toBase58());
          }
          
          const result = await getUserInfo(wallet?.publicKey?.toBase58());
          if (result.type === "admin" || wallet?.publicKey?.toBase58() === contractOwner.toBase58()) setIsAdmin(true);
          else setIsAdmin(false);

          const influencer = await getCouponInfoByWallet(wallet?.publicKey?.toBase58());
          // console.log("influencer === ", influencer)
          if (!influencer.error) setIsInfluencer(true);
          else setIsInfluencer(false);
        }
      } catch (error) {
        console.error("Error during initialization:", error);
      }
    }

    checkLogin();
    initialize();
  }, [wallet]);

  const getClientIp = async() => {
    try {
      const res = await fetch('https://api.ipify.org?format=json');
      const data = await res.json();
      return data.ip;
    } catch (err) {
      console.error('Failed to get IP address:', err);
      return null;
    }
  }

  return (
    <header className="bg-white/5 backdrop-blur-sm border-b border-white/10 p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-0 sm:px-5">
        <div className="flex justify-between items-center">
          <Logo />
          <nav className="hidden md:flex gap-8 items-center">
            <div className="text-white hover:text-primary-500 font-medium transition-colors cursor-pointer">
              <Link to={`/board`}>
                Discover
              </Link>
            </div>
            <div className="text-white hover:text-primary-500 font-medium transition-colors cursor-pointer">
              <Link to={`/create`}>
                Create
              </Link>
            </div>
            <div className="text-white hover:text-primary-500 font-medium transition-colors cursor-pointer">
              <Link to={`/about`}>
                About
              </Link>
            </div>
            <a href="#" className="text-white hover:text-primary-500 font-medium transition-colors">
              Analytics
            </a>
            <a href="#" className="text-white hover:text-primary-500 font-medium transition-colors">
              Docs
            </a>
          </nav>
          <div className="text-white text-lg sm:text-xl font-medium flex z-30">
            {/* [Connect Wallet] */}
            {mounted && <WalletMultiButton style={{backgroundColor: 'transparent'}} />}
          </div>
        </div>
      </div>
    </header>
  );
};