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
import { AllTokens } from "./pages/alltokens";
import { AppProvider } from "./contexts/AppContext";
import Layout from "./components/Layout/Layout";
import { Document } from "./pages/document";
import { RefreshContextProvider } from './contexts/RefreshContext';

createRoot(document.getElementById("app") as HTMLElement).render(
    <AppProvider>
        <WalletProviders>
            <ContractContextProvider>
                <WebSocketProvider>
                    <RefreshContextProvider>
                        <StrictMode>
                            <BrowserRouter>
                                <Layout>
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
                                        <Route path="/alltokens" element={<AllTokens />} />
                                        <Route path="/docs" element={<Document />} />
                                    </Routes>
                                </Layout>
                            </BrowserRouter>
                        </StrictMode>
                    </RefreshContextProvider>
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
    </AppProvider>
);