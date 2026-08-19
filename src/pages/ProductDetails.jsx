import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="status-message">Loading product...</p>;
  if (error) return <p className="status-message error">Error: {error}</p>;
  if (!product)
    return <p className="status-message error">No product found.</p>;

  return (
    <main className="detail-page">
      <div className="detail-card">
        <img src={product.image} alt={product.title} className="detail-image" />

        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-rating">
            Rating: {product.rating?.rate ?? "4.5"} / 5
          </p>
          <p className="detail-description">{product.description}</p>

          <div className="product-actions detail-actions">
            <button
              type="button"
              className="primary-btn"
              onClick={() => addToCart(product)}
            >
              Add to cart
            </button>
            <Link to="/" className="secondary-btn">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
