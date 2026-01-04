// src/components/Header.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, User, Heart } from 'lucide-react';

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-gray-800"
          >
            LuxuryShop
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {['Home', 'Products', 'Categories', 'Deals', 'About'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ scale: 1.1 }}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search luxury products..."
                className="w-full px-4 py-2 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <motion.button whileHover={{ scale: 1.1 }} className="relative">
              <Heart className="h-6 w-6 text-gray-600" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} className="relative">
              <User className="h-6 w-6 text-gray-600" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-600" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                3
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;