
import { useState } from "react";

import LoginPage from "./Pages/LoginPage";
import ProductsPage from "./Pages/ProductsPage";

import "./App.css";

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    function handleLogout() {
        setIsLoggedIn(false);
    }

    if (!isLoggedIn) {
        return (
            <LoginPage onLogin={() => setIsLoggedIn(true)} />
        );
    }

    return (
        <div>

            <button onClick={handleLogout}>
                Logout
            </button>

            <ProductsPage />

        </div>
    );

}

export default App;
