import { useMemo, useState } from "react";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { Product } from "../types";

function ProductsPage() {

    useDocumentTitle("Home");

    const [search, setSearch] = useState("");

    const products = useMemo<Product[]>(
        () =>
            productsData.filter((p) =>
                p.name.toLowerCase().includes(search.trim().toLowerCase())),
        [search]
    );

    return (
        <>
            <section className="hero">
                <h1>Tech that works for you</h1>
                <p>Quality gadgets for work, study and play.</p>
                <input
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search products"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </section>

            <h2 className="section-title">Our Products</h2>

            {products.length === 0 ? (
                <p className="empty">No products found.</p>
            ) : (
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </>
    );
}

export default ProductsPage;
