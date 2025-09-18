import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const {
    cartItems = [],
    increaseQty,
    decreaseQty,
    deleteItem,
    clearCart,
    cartCount, // Add cart count from context
  } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-8 my-8 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-600">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Back to Shop
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-between border-b pb-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700">
                        {item.name}
                      </h3>
                      <p className="text-gray-500">
                        ₦{item.price.toLocaleString()} × {item.qty || 1}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 py-1 bg-gray-300 rounded-md hover:bg-gray-400"
                    >
                      -
                    </motion.button>
                    <span>{item.qty || 1}</span>
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => increaseQty(item.id)}
                      className="px-2 py-1 bg-gray-300 rounded-md hover:bg-gray-400"
                    >
                      +
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => deleteItem(item.id)}
                      className="text-red-600 hover:underline ml-3"
                    >
                      Remove
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Total & Buttons */}
          <div className="mt-6 flex justify-between items-center">
            <motion.p
              key={total} // ✅ Animate when total changes
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-lg font-bold text-gray-800"
            >
              Total: ₦{total.toLocaleString()}
            </motion.p>

            <div className="flex gap-4 items-center">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={clearCart}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Clear Cart
              </motion.button>

              <Link
                to="/checkout"
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Checkout
              </Link>

              {/* Cart Count Badge */}
              <motion.div
                key={cartCount} // ✅ Animate when cart count changes
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
              >
                {cartCount}
              </motion.div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
