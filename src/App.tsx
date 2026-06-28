import React, { useState, useEffect } from 'react';
import { Product, CartItem } from './types';
import HomePage from './components/HomePage';
import CollectionPage from './components/CollectionPage';
import CheckoutPage from './components/CheckoutPage';
import ProductDetailPage from './components/ProductDetailPage';
import AdminPage from './components/AdminPage';
import DashboardPage from './components/DashboardPage';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
        
        // Seed default cart items for a gorgeous Checkout experience matching Mockup Image 3
        const prod7 = data.find((p: Product) => p.id === 'prod-7'); // Zari Emerald Saree
        const prod8 = data.find((p: Product) => p.id === 'prod-8'); // Linen Tunic
        const prod9 = data.find((p: Product) => p.id === 'prod-9'); // Filigree Hoops
        const prod10 = data.find((p: Product) => p.id === 'prod-10'); // Silk Stole

        const seedCart: CartItem[] = [];
        if (prod7) seedCart.push({ product: prod7, quantity: 1, selectedSize: 'S' });
        if (prod8) seedCart.push({ product: prod8, quantity: 1, selectedSize: 'S' });
        if (prod9) seedCart.push({ product: prod9, quantity: 1, selectedSize: 'One Size' });
        if (prod10) seedCart.push({ product: prod10, quantity: 1, selectedSize: 'One Size' });

        if (seedCart.length > 0) {
          setCart(seedCart);
        }
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Set the first product as active selectedProduct when products are ready
  useEffect(() => {
    if (products.length > 0 && !selectedProduct) {
      // Find Emerald Silk Suite or Zardosi Emerald Silk Suit as fallback default
      const defaultProd = products.find(p => p.name === "Zardosi Emerald Silk Suit") || products[0];
      setSelectedProduct(defaultProd);
    }
  }, [products, selectedProduct]);

  // Cart Management Actions
  const handleAddToCart = (product: Product, size?: string) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === (size || 'S')
      );
      if (existingIdx !== -1) {
        const newCart = [...prevCart];
        newCart[existingIdx].quantity += 1;
        return newCart;
      }
      return [...prevCart, { product, quantity: 1, selectedSize: size || 'S' }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Scroll to top on screen changes for flawless presentation
  const handleNavigate = (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-primary">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="font-serif text-lg tracking-widest uppercase">ELARA LUXURY</p>
      </div>
    );
  }

  // Animation Variants for push and push_back, slide_up transitions
  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen"
        >
          {currentScreen === 'home' && (
            <HomePage
              products={products}
              onNavigate={handleNavigate}
              onSelectProduct={setSelectedProduct}
              onAddToCart={handleAddToCart}
            />
          )}

          {currentScreen === 'collection' && (
            <CollectionPage
              products={products}
              onNavigate={handleNavigate}
              onSelectProduct={setSelectedProduct}
              onAddToCart={handleAddToCart}
            />
          )}

          {currentScreen === 'checkout' && (
            <CheckoutPage
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveFromCart={handleRemoveFromCart}
              onClearCart={handleClearCart}
              onNavigate={handleNavigate}
            />
          )}

          {currentScreen === 'product-detail' && selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              onNavigate={handleNavigate}
              onSelectProduct={setSelectedProduct}
              onAddToCart={handleAddToCart}
            />
          )}

          {currentScreen === 'admin' && (
            <AdminPage
              products={products}
              onNavigate={handleNavigate}
              onUpdateProducts={fetchProducts}
            />
          )}

          {currentScreen === 'dashboard' && (
            <DashboardPage
              products={products}
              onNavigate={handleNavigate}
              onSelectProduct={setSelectedProduct}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
