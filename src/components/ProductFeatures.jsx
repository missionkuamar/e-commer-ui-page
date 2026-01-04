// src/components/ProductFeatures.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Award, Clock, Zap, Battery, Cpu } from 'lucide-react';

const ProductFeatures = ({ features, specifications }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-8"
    >
      {/* Key Features */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-start space-x-3"
            >
              <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Specifications */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Specifications</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {specifications.map((spec, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex items-center justify-between py-3 border-b border-gray-100"
            >
              <span className="text-gray-600 font-medium">{spec.name}</span>
              <span className="text-gray-900 font-semibold">{spec.value}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Premium Badges */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Premium Benefits</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-4 bg-white rounded-xl shadow-sm"
          >
            <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900">Premium Quality</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-4 bg-white rounded-xl shadow-sm"
          >
            <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900">24/7 Support</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-4 bg-white rounded-xl shadow-sm"
          >
            <Zap className="h-8 w-8 text-orange-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900">Fast Delivery</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-4 bg-white rounded-xl shadow-sm"
          >
            <Battery className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="font-semibold text-gray-900">2-Year Warranty</div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductFeatures;