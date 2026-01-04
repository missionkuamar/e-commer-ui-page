// src/components/AddToCart.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, Shield } from 'lucide-react';

const AddToCart = ({ price, stock }) => {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const totalPrice = price * quantity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-2xl p-6 shadow-lg border sticky top-24"
    >
      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
          <span className="text-sm text-gray-500">Total</span>
        </div>
        <div className="text-green-600 font-semibold mt-1">
          {stock > 10 ? 'In Stock' : `Only ${stock} left!`}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantity
        </label>
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            -
          </motion.button>
          <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
          >
            +
          </motion.button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-lg transition-shadow flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="h-5 w-5" />
          <span>Add to Cart</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gray-900 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:shadow-lg transition-shadow"
        >
          Buy Now
        </motion.button>

        {/* Secondary Actions */}
        <div className="flex space-x-3 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`flex-1 py-3 px-4 rounded-lg border flex items-center justify-center space-x-2 ${
              isWishlisted
                ? 'border-red-300 bg-red-50 text-red-600'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Heart
              className={`h-5 w-5 ${
                isWishlisted ? 'fill-current' : ''
              }`}
            />
            <span>Wishlist</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 px-4 rounded-lg border border-gray-300 hover:bg-gray-50 flex items-center justify-center space-x-2"
          >
            <Share2 className="h-5 w-5" />
            <span>Share</span>
          </motion.button>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Shield className="h-4 w-4" />
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>🔒</span>
            <span>SSL Encrypted</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AddToCart;