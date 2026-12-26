import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./Pages/LoginPage";
import ProductsPage from "./Pages/ProductsPage";
import ProductAboutPage from "./Pages/ProductAboutPage";
import CartPage from "./Pages/CartPage";
import AboutPage from "./Pages/AboutPage";
import Navbar from "./components/Navbar";
import CartProvider from "./context/CartProvider";
import { useLocalStorage } from "./hooks/useLocalStorage";

import "./App.css";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useLocalStorage<boolean>("isLoggedIn", false);

    if (!isLoggedIn) {
        return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
    }

    return (
        <CartProvider>
            <BrowserRouter>
                <Navbar onLogout={() => setIsLoggedIn(false)} />

                <main className="container">
                    <Routes>
                        <Route path="/" element={<ProductsPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/about/:id" element={<ProductAboutPage />} />
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </BrowserRouter>
        </CartProvider>
    );
}

export default App;
