import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, deleteItem, clearCart, cartCount } = useContext(CartContext);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <>
      <header>
        <nav className="navbar">
          <Link to="/" className="logo">FreshTech</Link>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart (<span id="cartCount">{cartCount}</span>)</Link></li>
          </ul>
          <button id="clearCart" className="clear-cart" onClick={clearCart}>Clear Cart</button>
        </nav>
      </header>

      <main className="cart-page">
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} style={{ width: "100px" }} />
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p>Price: ₦{item.price.toLocaleString()}</p>
                    <div className="quantity-controls">
                      <button onClick={() => decreaseQty(item.id)}>➖</button>
                      <span>{item.qty}</span>
                      <button onClick={() => increaseQty(item.id)}>➕</button>
                    </div>
                    <p>Total: ₦{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                  <button onClick={() => deleteItem(item.id)}>🗑️</button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Total: ₦<span id="cartTotal">{cartTotal.toLocaleString()}</span></h3>
              <div className="checkout-actions">
                <Link to="/checkout" className="checkout-button">Checkout</Link>
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default Cart;
