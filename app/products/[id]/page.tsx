'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiShoppingCart, FiHeart, FiStar, FiTruck, FiRefreshCw, FiShield, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import ProductCard from '../../components/ProductCard';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Link href="/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-primary-600">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary-600">Products</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Link href="/products" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-6">
          <FiArrowLeft /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-gradient-to-r from-gold-500 to-gold-600 text-white px-4 py-2 rounded-full font-semibold">
                  {product.badge}
                </span>
              )}
              {discountPercentage > 0 && (
                <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-2 rounded-full font-bold">
                  {discountPercentage}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">{product.category}</p>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center bg-green-600 text-white px-3 py-1 rounded font-semibold">
                <span>{product.rating}</span>
                <FiStar className="ml-1" />
              </div>
              <span className="text-gray-600">{product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-2xl text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="text-green-600 font-semibold">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block font-semibold mb-3">Select Size</label>
              <div className="flex gap-3">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 rounded-lg font-semibold transition ${
                      selectedSize === size
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block font-semibold mb-3">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition"
                >
                  -
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <button onClick={handleAddToCart} className="btn-primary flex-1 py-4 text-lg flex items-center justify-center">
                <FiShoppingCart className="mr-2" />
                Add to Cart
              </button>
              <button className="btn-outline px-6 py-4">
                <FiHeart className="text-xl" />
              </button>
            </div>

            {/* Features */}
            <div className="space-y-4 border-t pt-6">
              <div className="flex items-center gap-3 text-gray-700">
                <FiTruck className="text-xl text-primary-600" />
                <span>Free delivery on orders above ₹999</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FiRefreshCw className="text-xl text-primary-600" />
                <span>Easy 7-day return & exchange</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FiShield className="text-xl text-primary-600" />
                <span>100% authentic products</span>
              </div>
            </div>

            {/* Stock Status */}
            {product.inStock ? (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-700 font-semibold">✓ In Stock - Ships within 2-3 days</p>
              </div>
            ) : (
              <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700 font-semibold">Out of Stock - Notify me when available</p>
              </div>
            )}
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-16">
          <div className="flex gap-8 border-b mb-6">
            {['description', 'details', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 font-semibold capitalize transition ${
                  activeTab === tab
                    ? 'border-b-2 border-primary-600 text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
              <h3 className="text-xl font-bold mt-6 mb-3">Product Features</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Premium quality fabric</li>
                <li>Handcrafted with care</li>
                <li>Authentic traditional design</li>
                <li>Perfect for special occasions</li>
                <li>Easy to maintain</li>
              </ul>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Material & Care</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Premium quality fabric</li>
                  <li>• Dry clean recommended</li>
                  <li>• Iron on low heat</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Size & Fit</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• True to size</li>
                  <li>• Model wears size M</li>
                  <li>• Refer to size guide</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900">{product.rating}</div>
                  <div className="flex items-center justify-center gap-1 text-yellow-500 my-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="fill-current" />
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">{product.reviews} reviews</div>
                </div>
              </div>
              <p className="text-gray-600">Customer reviews will be displayed here.</p>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
