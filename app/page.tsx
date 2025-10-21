import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiTruck, FiShield, FiHeadphones, FiRefreshCw } from 'react-icons/fi';
import ProductCard from './components/ProductCard';
import { products } from './data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gradient-to-br from-primary-50 via-purple-50 to-gold-50">
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6 leading-tight">
                Discover
                <span className="block bg-gradient-to-r from-primary-600 to-gold-500 bg-clip-text text-transparent">
                  Timeless Elegance
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl">
                Experience the finest collection of authentic Indian ethnic wear and accessories. 
                From traditional sarees to designer jewelry, find your perfect style.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/products" className="btn-primary inline-flex items-center justify-center">
                  Shop Now
                  <FiArrowRight className="ml-2" />
                </Link>
                <Link href="/collections/bridal" className="btn-outline inline-flex items-center justify-center">
                  Bridal Collection
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <h3 className="text-3xl font-bold text-primary-600">10k+</h3>
                  <p className="text-sm text-gray-600">Happy Customers</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-600">500+</h3>
                  <p className="text-sm text-gray-600">Products</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary-600">4.8★</h3>
                  <p className="text-sm text-gray-600">Avg Rating</p>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block relative h-[500px]">
              <div className="absolute inset-0 grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <Image
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
                    alt="Ethnic wear"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-300 mt-12">
                  <Image
                    src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
                    alt="Bridal collection"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <FiTruck className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Free Shipping</h3>
              <p className="text-sm text-gray-600">On orders above ₹999</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <FiShield className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Secure Payment</h3>
              <p className="text-sm text-gray-600">100% secure transactions</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <FiRefreshCw className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">Easy Returns</h3>
              <p className="text-sm text-gray-600">7-day return policy</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <FiHeadphones className="text-2xl text-primary-600" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">Dedicated customer care</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              Featured Collection
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked selections from our premium range of ethnic wear and accessories
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/products" className="btn-primary inline-flex items-center">
              View All Products
              <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600">Explore our diverse range of collections</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: 'Ethnic Wear', image: 'https://images.unsplash.com/photo-1583391733981-5afd8b97af2a?w=600', link: '/products?category=Ethnic%20Wear' },
              { name: 'Bridal Collection', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600', link: '/products?category=Bridal%20Wear' },
              { name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', link: '/products?category=Jewelry' },
              { name: 'Accessories', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600', link: '/products?category=Accessories' },
              { name: 'Footwear', image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600', link: '/products?category=Footwear' },
              { name: 'Mens Wear', image: 'https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=600', link: '/products?category=Mens%20Wear' },
            ].map((category) => (
              <Link key={category.name} href={category.link} className="group">
                <div className="card overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                      <h3 className="text-white text-2xl font-display font-bold">{category.name}</h3>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Join Our Fashion Community
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Subscribe to get exclusive offers, style tips, and updates on new arrivals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <button className="btn-secondary whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
