import { Link, NavLink } from "react-router-dom";
import { useCart } from "../hooks/useCart";

function Navbar({ onLogout }: { onLogout: () => void }) {

    const { totalCount } = useCart();

    return (
        <header className="navbar">
            <Link to="/" className="logo">My<span>Store</span></Link>

            <nav>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/cart">
                    Cart <span className="badge">{totalCount}</span>
                </NavLink>
            </nav>

            <button className="btn btn-outline" onClick={onLogout}>Logout</button>
        </header>
    );
}

export default Navbar;
