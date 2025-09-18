import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const FeaturedProducts = () => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      icon: "🛒",
      style: { background: "#28a745", color: "#fff", fontWeight: "bold" },
    });
  };

  const products = [
    { id: 1, name: "Wireless Earbuds", price: 15000, img: "/Images/earpuds.jpg" },
    { id: 2, name: "Smartwatch", price: 25000, img: "/Images/smartwhristwash.jpg" },
    { id: 3, name: "Bluetooth Speaker", price: 18000, img: "/Images/bluetooth.jpg" },
  ];

  return (
    <section className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-10">Featured Products</h2>

      <div className="grid gap-8 max-w-6xl mx-auto px-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-lg font-bold text-blue-600 mb-4">
              ₦{product.price.toLocaleString()}
            </p>
            <button
              onClick={() => handleAddToCart(product)}
              className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg font-semibold 
                         hover:bg-blue-700 transition transform hover:-translate-y-0.5"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
