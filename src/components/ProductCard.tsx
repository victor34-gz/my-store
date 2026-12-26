import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import type { Product } from "../types";

function ProductCard({ product }: { product: Product }) {

    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    // پیام «اضافه شد» بعد از یک ثانیه پاک می‌شود
    useEffect(() => {
        if (!added) return;
        const timer = setTimeout(() => setAdded(false), 1000);
        return () => clearTimeout(timer);
    }, [added]);

    function handleAdd() {
        addToCart(product.id);
        setAdded(true);
    }

    return (
        <div className="product-card">
            <Link to={`/about/${product.id}`}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
            </Link>

            <p className="price">{product.price.toLocaleString()} Toman</p>

            <button className="btn" onClick={handleAdd}>
                {added ? "Added ✓" : "Add to Cart"}
            </button>
        </div>
    );
}

export default ProductCard;
