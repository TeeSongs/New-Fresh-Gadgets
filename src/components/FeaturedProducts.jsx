import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

import earbudsImg from "../assets/Images/earpuds.jpg";
import smartwatchImg from "../assets/Images/smartwhristwash.jpg";
import bluetoothImg from "../assets/Images/bluetooth.jpg";

const FeaturedProducts = () => {
  const { addToCart } = useContext(CartContext);

  
const handleAddToCart = (product) => {
  addToCart(product);
  toast.success(` ${product.name} added to cart!`, {
    icon: '🛒',
    style: {
      background: '#28a745', // success green
      color: '#fff',
      fontWeight: 'bold',
    },
  });
};

  return (
    <section className="featured">
      <h2 className="section-title">Featured Products</h2>
      <div className="products-container">
        <div className="product-card">
          <img src={earbudsImg} alt="Wireless Earbuds" />
          <h3>Wireless Earbuds</h3>
          <p className="price">₦15,000</p>
          <button
            className="btn"
            onClick={() =>
              handleAddToCart({
                id: 1,
                name: "Wireless Earbuds",
                price: 15000,
                img: earbudsImg,
              })
            }
          >
            Add to Cart
          </button>
        </div>

        <div className="product-card">
          <img src={smartwatchImg} alt="Smartwatch" />
          <h3>Smartwatch</h3>
          <p className="price">₦25,000</p>
          <button
            className="btn"
            onClick={() =>
              handleAddToCart({
                id: 2,
                name: "Smartwatch",
                price: 25000,
                img: smartwatchImg,
              })
            }
          >
            Add to Cart
          </button>
        </div>

        <div className="product-card">
          <img src={bluetoothImg} alt="Bluetooth Speaker" />
          <h3>Bluetooth Speaker</h3>
          <p className="price">₦18,000</p>
          <button
            className="btn"
            onClick={() =>
              handleAddToCart({
                id: 3,
                name: "Bluetooth Speaker",
                price: 18000,
                img: bluetoothImg,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
