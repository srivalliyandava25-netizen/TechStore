import { useMemo, useState } from "react";

function Checkout({ cart, setCart }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
  });

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const updateQuantity = (id, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!cart.length) {
      return;
    }

    alert(`Thanks ${formData.fullName}! Your order has been placed.`);
    setCart([]);
    setFormData({ fullName: "", email: "", address: "" });
  };

  return (
    <main className="checkout-page">
      <div className="checkout-card">
        <div className="checkout-header">
          <p className="eyebrow">Secure checkout</p>
          <h2>Complete your order</h2>
        </div>

        {cart.length === 0 ? (
          <p className="status-message">Your cart is empty. Add some products to continue.</p>
        ) : (
          <div className="cart-summary">
            <div className="cart-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} />

                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <p>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>

                  <div className="qty-controls">
                    <button type="button" onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="total-box">
              <p>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="checkout-form">
          <label>
            <span>Full Name</span>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            />
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </label>

          <label>
            <span>Shipping Address</span>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="Enter your address"
            />
          </label>

          <button type="submit" className="primary-btn" disabled={cart.length === 0}>
            Place order
          </button>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
