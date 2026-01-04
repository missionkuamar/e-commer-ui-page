// src/components/ProductInfo.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Truck, RotateCcw, Crown } from 'lucide-react';

const ProductInfo = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* Brand and Title */}
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Crown className="h-5 w-5 text-yellow-500" />
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            {product.brand}
          </span>
        </div>
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          {product.name}
        </h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div
                key={star}
                className={`h-4 w-4 ${
                  star <= product.rating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              >
                ★
              </div>
            ))}
          </div>
          <span className="text-gray-600">{product.reviewCount} reviews</span>
          <span className="text-green-600 font-semibold">In Stock</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-baseline space-x-3">
        <span className="text-4xl font-bold text-gray-900">${product.price}</span>
        {product.originalPrice && (
          <span className="text-2xl text-gray-500 line-through">
            ${product.originalPrice}
          </span>
        )}
        {product.discount && (
          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-semibold">
            Save {product.discount}%
          </span>
        )}
      </div>

      {/* Color Selection */}
      <div>
        <h3 className="font-semibold text-lg mb-3">Color: {selectedColor.name}</h3>
        <div className="flex space-x-3">
          {product.colors.map((color) => (
            <motion.button
              key={color.name}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedColor(color)}
              className={`w-12 h-12 rounded-full border-2 ${
                selectedColor.name === color.name
                  ? 'border-blue-500 ring-2 ring-blue-200'
                  : 'border-gray-300'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-lg">Size</h3>
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Size Guide
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {product.sizes.map((size) => (
            <motion.button
              key={size}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSize(size)}
              className={`py-3 text-center rounded-lg border font-medium ${
                selectedSize === size
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              } ${
                size === 'Out of Stock'
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : ''
              }`}
              disabled={size === 'Out of Stock'}
            >
              {size}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Truck className="h-5 w-5" />
          <span>Free Shipping</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <RotateCcw className="h-5 w-5" />
          <span>30-Day Returns</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <Shield className="h-5 w-5" />
          <span>2-Year Warranty</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductInfo;