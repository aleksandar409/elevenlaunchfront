import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { WalletProviders } from "./contexts/WalletContext";
import ContractContextProvider from "./contexts/ContractContext";
import { Board } from "./pages/board/Board";
import { Create } from "./pages/create/Create";
import { About } from "./pages/about/About";
import { TokenPage } from "./pages/token";
import { Docs } from "./pages/docs";
import { WebSocketProvider } from './contexts/WebSocketContext';
import { TokenCreationPage } from "./pages/tokena";
import { AwaitingTokenDetail } from "./pages/awaitingtokendetail";

createRoot(document.getElementById("app") as HTMLElement).render(
    <>
        <WalletProviders>
            <ContractContextProvider>
                <WebSocketProvider>
                    <StrictMode>
                        <BrowserRouter>
                        <Routes>
                            {/* <Route path="/" element={<UnderDevelopment />} /> */}
                            <Route path="/" element={<Board />} />
                            <Route path="/board" element={<Board />} />
                            <Route path="/create/:id" element={<Create />} />
                            <Route path="/create" element={<Create />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/token/:id" element={<TokenPage />} />
                            <Route path="/docs/:id" element={<Docs />} />
                            <Route path="/tokena" element={<TokenCreationPage />} />
                            <Route path="/awaitingtokendetail/:id" element={<AwaitingTokenDetail />} />
                        </Routes>
                        </BrowserRouter>
                    </StrictMode>
                </WebSocketProvider>
            </ContractContextProvider>
        </WalletProviders>
        <ToastContainer
            autoClose={5000}
            hideProgressBar
            pauseOnHover={false}
            pauseOnFocusLoss={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
        />
    </>
);