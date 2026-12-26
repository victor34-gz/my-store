
import productsData from "../data/products.json";

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

function ProductsPage() {

    const products: Product[] = productsData;

    return (
        <div className="products-container">

            <h1>Our Products</h1>

            <div className="products-grid">

                {products.map((product) => (

                    <div className="product-card" key={product.id}>

                        <img src={product.image} alt={product.name} />

                        <h3>{product.name}</h3>

                        <p>
                            {product.price.toLocaleString()} Toman
                        </p>

                        <button>
                            Add to Cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default ProductsPage;
