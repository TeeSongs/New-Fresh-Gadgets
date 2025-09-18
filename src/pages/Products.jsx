// src/pages/Products.jsx
import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import productsData from "../data/products.json";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const handleLoadMore = () => setVisibleCount((prev) => prev + 4);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleCategoryChange = (e) => setSelectedCategory(e.target.value);
  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const categories = ["all", ...new Set(productsData.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Filter Bar */}
      <section className="flex flex-wrap justify-center gap-4 my-8">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
        <button
          onClick={handleClearFilters}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Clear Filters
        </button>
      </section>

      {/* Products List */}
      <section>
        <h2 className="text-2xl font-bold text-center mb-8">All Products</h2>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-lg text-red-500 py-8">
            No products found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.slice(0, visibleCount).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center hover:scale-105 hover:shadow-lg transition-transform duration-300"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 object-contain mb-4 rounded-md"
                />
                <h3 className="text-lg font-medium text-gray-800 mb-1">
                  {product.name}
                </h3>
                <p className="font-semibold text-gray-600 mb-3">
                  ₦{product.price.toLocaleString()}
                </p>
                <button
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}

        {visibleCount < filteredProducts.length && (
          <div className="flex justify-center mt-8">
            <button
              className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
              onClick={handleLoadMore}
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;
