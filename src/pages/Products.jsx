import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/Images/freenet.svg';
import productsData from '../data/products.json';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';
import '../products.min.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { addToCart, cartCount } = useContext(CartContext);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + 4);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const categories = [
    'all',
    ...new Set(productsData.map(product => product.category))
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <img src={logo} alt="Logo" />
          <div className="logo">FreshTech</div>
          <button className="menu-toggle" id="menuToggle">&#9776;</button>
        </div>

        <nav className="nav-links" id="navLinks">
          <Link to="/">Home</Link>
          <Link to="/products" className="active">Products</Link>
          <Link to="/cart">
            Cart (<span id="cartCount">{cartCount}</span>)
          </Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <section className="filter-bar">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <select value={selectedCategory} onChange={handleCategoryChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <button className="clear-btn" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </section>

      <section className="products-page">
        <h2 className="section-title">All Products</h2>
        <div className="products-container">
          {filteredProducts.slice(0, visibleCount).map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.img} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">₦{product.price.toLocaleString()}</p>
              <button
                className="btn"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {visibleCount < filteredProducts.length && (
          <div className="load-more-container">
            <button
              className=" load-more-btn"
              onClick={handleLoadMore}
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default Products;
