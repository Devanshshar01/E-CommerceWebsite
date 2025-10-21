import Link from 'next/link';
import { FiHeart } from 'react-icons/fi';

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4 text-center">
        <FiHeart className="text-6xl text-gray-400 mx-auto mb-6" />
        <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
          Your Wishlist is Empty
        </h1>
        <p className="text-gray-600 mb-8">
          Save your favorite items here for easy access
        </p>
        <Link href="/products" className="btn-primary inline-flex items-center">
          Explore Products
        </Link>
      </div>
    </div>
  );
}
