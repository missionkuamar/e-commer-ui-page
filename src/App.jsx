// src/App.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import ProductImageCarousel from './components/ProductImageCarousel';
import ProductInfo from './components/ProductInfo';
import AddToCart from './components/AddToCart';
import RatingSystem from './components/RatingSystem';
import ProductFeatures from './components/ProductFeatures';
import ReviewList from './components/ReviewList';
import RelatedProducts from './components/RelatedProducts';

// Mock data for our luxury product
const productData = {
  id: 'luxury-watch-001',
  name: 'Chronograph Master Pro - Limited Edition',
  brand: 'EliteTime',
  price: 24500,
  originalPrice: 29900,
  discount: 18,
  rating: 4.8,
  reviewCount: 142,
  stock: 8,
  colors: [
    { name: 'Rose Gold', value: '#b76e79' },
    { name: 'Platinum', value: '#e5e4e2' },
    { name: 'Midnight Black', value: '#2c2c2c' }
  ],
  sizes: ['Standard', 'Large', 'XL', 'Out of Stock'],
  images: [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
    'https://images.unsplash.com/photo-1547996160-81dfd58739ec?w=800',
    'https://images.unsplash.com/photo-1526045431048-f857369baa09?w=800',
    'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800'
  ]
};

const features = [
  {
    title: 'Swiss Automatic Movement',
    description: 'Precision-engineered with 25 jewels and 42-hour power reserve'
  },
  {
    title: 'Sapphire Crystal Glass',
    description: 'Scratch-resistant with anti-reflective coating'
  },
  {
    title: 'Water Resistant 100m',
    description: 'Suitable for swimming and snorkeling'
  },
  {
    title: 'Limited Edition',
    description: 'Only 500 pieces manufactured worldwide'
  },
  {
    title: 'Ceramic Bezel',
    description: 'Durable and fade-resistant ceramic construction'
  },
  {
    title: 'Luminous Hands',
    description: 'Super-LumiNova coating for perfect visibility'
  }
];

const specifications = [
  { name: 'Movement', value: 'Automatic Swiss' },
  { name: 'Case Material', value: '316L Stainless Steel' },
  { name: 'Crystal', value: 'Sapphire' },
  { name: 'Water Resistance', value: '100 meters' },
  { name: 'Diameter', value: '42mm' },
  { name: 'Thickness', value: '12mm' },
  { name: 'Strap', value: 'Alligator Leather' },
  { name: 'Warranty', value: '5 Years International' }
];

const reviews = [
  {
    id: 1,
    author: 'James Wilson',
    rating: 5,
    date: '2024-01-15',
    title: 'Exceptional craftsmanship!',
    content: 'This watch exceeds all expectations. The attention to detail is remarkable and it keeps perfect time. The rose gold finish is stunning.',
    helpful: 24,
    verified: true,
    purchaseType: 'Direct from Brand'
  },
  {
    id: 2,
    author: 'Sarah Chen',
    rating: 5,
    date: '2024-01-10',
    title: 'Worth every penny',
    content: 'I have been collecting watches for 15 years, and this is by far one of the best in my collection. The movement is smooth and the design is timeless.',
    helpful: 18,
    verified: true,
    purchaseType: 'Authorized Dealer'
  },
  {
    id: 3,
    author: 'Michael Rodriguez',
    rating: 4,
    date: '2024-01-08',
    title: 'Beautiful timepiece',
    content: 'The watch is gorgeous and gets compliments everywhere I go. The only minor issue is the strap could be more comfortable, but overall excellent.',
    helpful: 12,
    verified: true,
    purchaseType: 'Online Store'
  }
];

const relatedProducts = [
  {
    id: 1,
    name: 'Diver Professional 300m',
    description: 'Professional diving watch with helium escape valve',
    price: 18900,
    originalPrice: 22500,
    discount: 16,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1565448036357-97ca4d9d7e78?w=400'
  },
  {
    id: 2,
    name: 'Heritage Classic Gold',
    description: 'Vintage inspired dress watch with Roman numerals',
    price: 16700,
    rating: 4.9,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1544829728-eeaca5d865b3?w=400'
  },
  {
    id: 3,
    name: 'Sport Chrono Carbon',
    description: 'Lightweight carbon fiber sports chronograph',
    price: 21300,
    originalPrice: 24900,
    discount: 14,
    rating: 4.6,
    reviews: 112,
    image: 'https://images.unsplash.com/photo-1582142306909-195724d1a6ef?w=400'
  },
  {
    id: 4,
    name: 'Moonphase Master',
    description: 'Complicated moonphase with perpetual calendar',
    price: 32500,
    rating: 4.8,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Product Section */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ProductImageCarousel images={productData.images} />
            </motion.div>

            {/* Product Info and Add to Cart */}
            <div className="space-y-8">
              <ProductInfo product={productData} />
              <AddToCart price={productData.price} stock={productData.stock} />
            </div>
          </div>
        </section>

        {/* Rating System */}
        <section className="mb-16">
          <RatingSystem 
            averageRating={productData.rating} 
            totalReviews={productData.reviewCount}
          />
        </section>

        {/* Features & Specifications */}
        <section className="mb-16">
          <ProductFeatures 
            features={features} 
            specifications={specifications} 
          />
        </section>

        {/* Reviews */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Customer Reviews ({reviews.length})
          </h2>
          <ReviewList reviews={reviews} />
        </section>

        {/* Related Products */}
        <section className="mb-16">
          <RelatedProducts products={relatedProducts} />
        </section>
      </main>
    </div>
  );
}

export default App;