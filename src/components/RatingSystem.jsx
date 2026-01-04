// src/components/RatingSystem.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, ThumbsDown } from 'lucide-react';

const RatingSystem = ({ averageRating, totalReviews, onRate }) => {
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const ratings = [
    { stars: 5, percentage: 75, count: 150 },
    { stars: 4, percentage: 15, count: 30 },
    { stars: 3, percentage: 5, count: 10 },
    { stars: 2, percentage: 3, count: 6 },
    { stars: 1, percentage: 2, count: 4 },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Overall Rating */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-2 mb-4">
            <div className="text-5xl font-bold text-gray-900">{averageRating}</div>
            <div className="text-right">
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${
                      star <= Math.floor(averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {totalReviews} reviews
              </div>
            </div>
          </div>

          {/* Rating Bars */}
          <div className="space-y-2">
            {ratings.map((rating) => (
              <div key={rating.stars} className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 w-16">
                  <span className="text-sm text-gray-600">{rating.stars}</span>
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rating.percentage}%` }}
                    transition={{ duration: 1, delay: rating.stars * 0.1 }}
                    className="bg-yellow-400 h-2 rounded-full"
                  />
                </div>
                <span className="text-sm text-gray-600 w-8 text-right">
                  {rating.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* User Rating */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Rate this product</h3>
          <div className="flex items-center space-x-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setUserRating(star);
                  onRate?.(star);
                }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1"
              >
                <Star
                  className={`h-8 w-8 ${
                    star <= (hoverRating || userRating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              </motion.button>
            ))}
          </div>

          {/* Helpful Buttons */}
          <div className="flex space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors"
            >
              <ThumbsUp className="h-4 w-4" />
              <span>Helpful (42)</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
            >
              <ThumbsDown className="h-4 w-4" />
              <span>Not Helpful (3)</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingSystem;