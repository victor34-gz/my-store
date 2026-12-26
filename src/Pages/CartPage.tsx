import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function CartPage() {

    useDocumentTitle("Cart");

    const { lines, totalPrice, addToCart, decrease, remove, clear } = useCart();

    if (lines.length === 0) {
        return (
            <div className="panel empty">
                <h2>Your cart is empty</h2>
                <Link to="/" className="btn">Start shopping</Link>
            </div>
        );
    }

    return (
        <>
            <h1 className="section-title">Shopping Cart</h1>

            <div className="panel">
                {lines.map((line) => (
                    <div className="cart-row" key={line.id}>
                        <img src={line.image} alt={line.name} />

                        <div className="cart-info">
                            <Link to={`/about/${line.id}`}>{line.name}</Link>
                            <span>{line.price.toLocaleString()} Toman</span>
                        </div>

                        <div className="quantity">
                            <button onClick={() => decrease(line.id)} aria-label="Decrease">−</button>
                            <span>{line.quantity}</span>
                            <button onClick={() => addToCart(line.id)} aria-label="Increase">+</button>
                        </div>

                        <strong>{(line.price * line.quantity).toLocaleString()} Toman</strong>

                        <button className="link-danger" onClick={() => remove(line.id)}>Remove</button>
                    </div>
                ))}

                <div className="cart-total">
                    <button className="btn btn-outline" onClick={clear}>Clear cart</button>
                    <h2>Total: {totalPrice.toLocaleString()} Toman</h2>
                </div>
            </div>
        </>
    );
}

export default CartPage;
