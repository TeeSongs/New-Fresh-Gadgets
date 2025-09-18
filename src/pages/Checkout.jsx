import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const calculatedTotal = cartItems.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
    setTotal(calculatedTotal);
  }, [cartItems]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConfirmed(true);
    clearCart();
    localStorage.removeItem("cart");
  };

  return (
    <div className="max-w-3xl mx-auto p-8 my-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Checkout
      </h2>

      <AnimatePresence mode="wait">
        {!isConfirmed ? (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {/* Order Summary */}
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">
                Order Summary
              </h3>
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                <div className="space-y-2">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between border-b pb-2 text-gray-700"
                    >
                      <span>
                        {item.name} × {item.qty || 1}
                      </span>
                      <span>
                        ₦{(item.price * (item.qty || 1)).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-4 text-lg font-bold text-gray-800">
                Total: ₦{total.toLocaleString()}
              </p>
            </div>

            {/* Place Order Button */}
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className={`w-full py-3 rounded-md text-white font-semibold transition ${
                cartItems.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-700 hover:bg-blue-600"
              }`}
            >
              Place Order
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-4"
          >
            <h3 className="text-xl font-semibold text-green-600">
              🎉 Order Confirmed!
            </h3>
            <p className="text-gray-700">Thank you for shopping with FreshTech.</p>
            <Link
              to="/"
              className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Back to Home
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
