import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import logo from "../assets/Images/freenet.svg";

const Navbar = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <header>
      <nav className="navbar">
        <div className="brand">
          <img src={logo} alt="Logo" />
          <div className="logo">FreshTech</div>
        </div>

        <button className="menu-toggle" id="menuToggle">☰</button>

        <ul className="nav-links" id="navLinks">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          
          <li><Link to="/cart">Cart (<span id="cartCount">{cartCount}</span>)</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
