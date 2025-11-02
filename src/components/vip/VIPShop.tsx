import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { ShoppingCart, LogOut, Package, LogIn, Search, Heart, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import ProductGrid from './ProductGrid';
import Cart from './Cart';
import LoginPage from '../auth/LoginPage';
import HeroSlider from './HeroSlider';
import CategorySlider from './CategorySlider';
import type { Database } from '../../lib/database.types';

type Product = Database['public']['Tables']['products']['Row'];
type CartItem = Database['public']['Tables']['cart_items']['Row'] & {
  products: Product;
};

export default function VIPShop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, signOut, profile } = useAuth();

  useEffect(() => {
    loadProducts();
    if (user) {
      loadCart();
      // Close login modal when user successfully logs in
      setShowLoginModal(false);
    }
  }, [user]);

  useEffect(() => {
    // Filter products based on category and search
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        product.description.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchQuery]);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const { data, error } = await supabase
        .from('cart_items')
        .select('*, products(*)')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCartItems(data || []);
    } catch (err) {
      console.error('Error loading cart:', err);
    }
  };

  const addToCart = async (productId: string) => {
    // Check if user is logged in
    if (!user || !profile) {
      setShowLoginModal(true);
      return;
    }

    try {
      const existingItem = cartItems.find(item => item.product_id === productId);

      if (existingItem) {
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + 1 })
          .eq('id', existingItem.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('cart_items')
          .insert([{ product_id: productId, quantity: 1, user_id: profile.id }]);

        if (error) throw error;
      }

      await loadCart();
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Premium Navigation Bar */}
      <nav className="bg-white shadow-lg border-b border-green-100 sticky top-0 z-40 backdrop-blur-lg bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-2.5 rounded-xl shadow-lg">
                <Package className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  SuperMart
                </h1>
                {user && profile?.role === 'vip' && (
                  <span className="text-xs text-green-600 font-semibold">VIP Member</span>
                )}
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {user ? (
                <>
                  <button className="p-3 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all">
                    <Heart className="w-6 h-6" />
                  </button>
                  <button
                    onClick={() => setShowCart(true)}
                    className="relative p-3 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                  <div className="flex items-center space-x-3 pl-3 border-l-2 border-gray-200">
                    <div className="hidden lg:block text-right">
                      <p className="text-sm font-semibold text-gray-900">{profile?.full_name}</p>
                      <p className="text-xs text-green-600">{profile?.role?.toUpperCase()}</p>
                    </div>
                    <button className="p-3 bg-green-50 text-green-600 hover:bg-green-100 rounded-xl transition-all">
                      <User className="w-6 h-6" />
                    </button>
                    <button
                      onClick={signOut}
                      className="flex items-center space-x-2 px-4 py-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="hidden lg:inline">Sign Out</span>
                    </button>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl transition-all shadow-lg hover:shadow-xl font-semibold"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Slider - Full Width */}
      <div className="w-full">
        <HeroSlider />
      </div>

      {/* Quick Stats Banner */}
      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center">
              <p className="text-3xl md:text-4xl font-bold">500+</p>
              <p className="text-sm md:text-base opacity-90">Products</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl md:text-4xl font-bold">24/7</p>
              <p className="text-sm md:text-base opacity-90">Delivery</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl md:text-4xl font-bold">100%</p>
              <p className="text-sm md:text-base opacity-90">Fresh</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl md:text-4xl font-bold">50%</p>
              <p className="text-sm md:text-base opacity-90">Off Deals</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 space-y-12">
        {/* Category Slider */}
        <CategorySlider 
          onCategorySelect={setSelectedCategory}
          selectedCategory={selectedCategory}
        />

        {/* Products Section */}
        <div>
          {/* Section Header with Badge */}
          <div className="relative mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {selectedCategory || 'All Products'}
                  </h2>
                  {selectedCategory && (
                    <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
                      Filtered
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600 text-lg">
                    <span className="font-bold text-green-600">{filteredProducts.length}</span> products available
                  </p>
                  <div className="h-4 w-px bg-gray-300"></div>
                  <p className="text-gray-500 text-sm">Updated daily</p>
                </div>
              </div>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <span>Clear Filter</span>
                  <span className="text-lg">✕</span>
                </button>
              )}
            </div>
            {/* Decorative underline */}
            <div className="mt-4 h-1 w-32 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full"></div>
          </div>

          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
        </div>
      </main>

      {showCart && user && (
        <Cart
          cartItems={cartItems}
          onClose={() => setShowCart(false)}
          onUpdate={loadCart}
        />
      )}

      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto p-4">
          <div className="relative w-full max-w-md my-8">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition z-10"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="[&>div]:min-h-0 [&>div]:bg-transparent [&>div]:p-0 max-h-[85vh] overflow-y-auto">
              <LoginPage />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
