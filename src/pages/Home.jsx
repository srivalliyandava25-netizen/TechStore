import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="status-message">Loading products...</p>;
  if (error) return <p className="status-message error">Error: {error}</p>;

  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">Smart tech for everyday life</p>
        <h1>Discover your next favorite gadget</h1>
        <Link to="/checkout" className="primary-btn">
          Go to checkout
        </Link>
      </section>

      <section className="products-section">
        <div className="section-heading">
          <h2>Featured products</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <div className="product-info">
                <h3>{product.title}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <div className="product-actions">
                  <Link to={`/product/${product.id}`} className="secondary-btn">
                    View details
                  </Link>
                  <button
                    type="button"
                    className="primary-btn small"
                    onClick={() => addToCart(product)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;


