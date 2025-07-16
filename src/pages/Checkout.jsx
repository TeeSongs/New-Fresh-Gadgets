import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../checkout.min.css";
import logo from "../assets/Images/freenet.svg";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);

    const calculatedTotal = storedCart.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
    setTotal(calculatedTotal);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConfirmed(true);
    localStorage.removeItem("cart");
  };

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <img src={logo} alt="Logo" />
          <div className="logo">FreshTech</div>
        </div>
        <button className="menu-toggle">&#9776;</button>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </header>

      <main className="checkout-container">
        <h2>Checkout</h2>

        {!isConfirmed ? (
          <>
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Customer Info</h3>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" required />
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" required />
              </div>

              <div className="form-section">
                <h3>Shipping Address</h3>
                <label htmlFor="address">Address</label>
                <input type="text" id="address" name="address" required />
                <label htmlFor="city">City</label>
                <input type="text" id="city" name="city" required />
                <label htmlFor="state">State</label>
                <input type="text" id="state" name="state" required />
              </div>

              <div className="form-section">
                <h3>Order Summary</h3>
                {cart.length === 0 ? (
                  <p>Your cart is empty.</p>
                ) : (
                  <div id="orderSummary">
                    {cart.map((item) => {
                      const subtotal = item.price * (item.qty || 1);
                      return (
                        <div className="checkout-item" key={item.id}>
                          <p>
                            <strong>{item.name}</strong> × {item.qty || 1}
                          </p>
                          <p>₦{subtotal.toLocaleString()}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
                <p>
                  <strong>Total:</strong> ₦<span id="orderTotal">{total.toLocaleString()}</span>
                </p>
              </div>

              <button type="submit" className="btn" disabled={cart.length === 0}>
                Place Order
              </button>
            </form>
          </>
        ) : (
          <div id="confirmation">
            <h3>🎉 Order Confirmed!</h3>
            <p>Thank you for shopping with FreshTech.</p>
          </div>
        )}
      </main>
    </>
  );
};

export default Checkout;
