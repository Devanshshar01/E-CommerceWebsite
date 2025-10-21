'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="card group cursor-pointer h-full">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-[3/4]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {product.badge}
            </span>
          )}
          {discountPercentage > 0 && (
            <span className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              {discountPercentage}% OFF
            </span>
          )}
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center gap-3">
            <button
              onClick={handleAddToCart}
              className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white text-primary-600 p-3 rounded-full hover:bg-primary-600 hover:text-white shadow-lg"
            >
              <FiShoppingCart className="text-xl" />
            </button>
            <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 bg-white text-red-500 p-3 rounded-full hover:bg-red-500 hover:text-white shadow-lg">
              <FiHeart className="text-xl" />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{product.category}</p>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center bg-green-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
              <span>{product.rating}</span>
              <FiStar className="ml-1 text-xs" />
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          {/* Stock Status */}
          {!product.inStock && (
            <p className="text-red-500 text-sm font-semibold mt-2">Out of Stock</p>
          )}
        </div>
      </div>
    </Link>
  );
}
