'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiHeart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <p className="hidden md:block">🎉 Free Shipping on Orders Above ₹999 | Use Code: WELCOME10</p>
          <p className="md:hidden">🎉 Free Shipping Above ₹999</p>
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-gold-300 transition">Track Order</span>
            <span className="cursor-pointer hover:text-gold-300 transition">Help</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-display font-bold bg-gradient-to-r from-primary-600 to-gold-500 bg-clip-text text-transparent">
              ✨ Maharaja Collection
            </h1>
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="flex items-center gap-2 hover:text-primary-600 transition">
              <span className="font-medium">Products</span>
            </Link>
            <Link href="/wishlist" className="flex items-center gap-2 hover:text-primary-600 transition">
              <FiHeart className="text-xl" />
              <span className="font-medium">Wishlist</span>
            </Link>
            <Link href="/account" className="flex items-center gap-2 hover:text-primary-600 transition">
              <FiUser className="text-xl" />
              <span className="font-medium">Account</span>
            </Link>
            <Link href="/cart" className="relative flex items-center gap-2 hover:text-primary-600 transition">
              <FiShoppingCart className="text-xl" />
              <span className="font-medium">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              <Link href="/products" className="flex items-center gap-2 hover:text-primary-600 transition">
                <span className="font-medium">Products</span>
              </Link>
              <Link href="/wishlist" className="flex items-center gap-2 hover:text-primary-600 transition">
                <FiHeart />
                <span className="font-medium">Wishlist</span>
              </Link>
              <Link href="/account" className="flex items-center gap-2 hover:text-primary-600 transition">
                <FiUser />
                <span className="font-medium">Account</span>
              </Link>
              <Link href="/cart" className="flex items-center gap-2 hover:text-primary-600 transition">
                <FiShoppingCart />
                <span className="font-medium">Cart {cartCount > 0 && `(${cartCount})`}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
