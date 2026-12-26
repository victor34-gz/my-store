import { Link, useParams } from "react-router-dom";
import products from "../data/products.json";
import { useCart } from "../hooks/useCart";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function ProductAboutPage() {

    const { id } = useParams();
    const { addToCart, items } = useCart();

    const product = products.find((p) => p.id === Number(id));

    useDocumentTitle(product ? product.name : "Not found");

    if (!product) {
        return (
            <div className="empty">
                <p>Product not found.</p>
                <Link to="/">Back to home</Link>
            </div>
        );
    }

    const inCart = items.find((i) => i.id === product.id)?.quantity ?? 0;

    return (
        <>
            <Link to="/" className="back">← Back to products</Link>

            <div className="panel detail">
                <img src={product.image} alt={product.name} />

                <div>
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>

                    <ul>
                        {product.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>

                    <p className="price">{product.price.toLocaleString()} Toman</p>

                    <button className="btn" onClick={() => addToCart(product.id)}>
                        Add to Cart
                    </button>

                    {inCart > 0 && (
                        <p className="note">
                            {inCart} in your cart · <Link to="/cart">View cart</Link>
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}

export default ProductAboutPage;
