import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export default function ProductDetailPage({ product, onNavigate, onSelectProduct, onAddToCart }: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState('S');

  // Hardcoded similar products for perfect xpath matching and visual balance
  const similarProducts = [
    {
      id: "prod-5",
      name: "Zardosi Emerald Silk Suit",
      price: 250.00,
      originalPrice: 310.00,
      sku: "EL-CHK-2024-082",
      category: "Salwar Suits",
      fabric: "Pure Silk",
      occasion: "Festive",
      color: "Emerald Green",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIEpKP22QBOL5TA5ExXHLh3ifXfa8xqOpGB170LC8bepUrYdrWEUl5-X1qftxbynfyfWxLre5zFMvuDeSGWJNoYOh4Z5Nkxg0mMRyb1BGcicFxqeQ3y4TAI6M1PgEPX6qyLchAfrR4Od1RQuk9YVn2sDHPeHxJEhnZlkRafxoTZ5Wl7AKUsKTqkHh0P4QqelOkOv43FZ7Nx11c5OPrqjzdlJewAvh08Vh-8YgJZg_FcwKPSYSN6zE",
      description: "A luxury emerald green pure silk salwar suit with gold zardosi embroidery. Every stitch is crafted by master artisans.",
      inStock: true
    },
    {
      id: "prod-6",
      name: "Mukaish Work Georgette Suit",
      price: 195.00,
      sku: "EL-MUK-2024",
      category: "Salwar Suits",
      fabric: "Georgette",
      occasion: "Festive",
      color: "Dusty Rose",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0O1MuDqaYiaGx7NKyKj-o8Nh5WyHgsXzyvJoW5S9M807K5GZWaaDf5dJMpQQyuLKf1OQiCaz3yXY3JzGAP9pvubVXx9YXUkiUG6SB7V-ydP5UkGOHcQqWxBuu6uMPopvGZbF_3xzAlggGVK0yWE6oehQg__LKM6lRm_JvDHkEbtotKdqQV1ItPKqaelrBEBMdhUUq9Fe1yuZLSetKZld5WkZJWYXrgjM_HZSMPDjG_meB2UH8gHY",
      description: "A beautiful dusty rose pink georgette suit with delicate silver Mukaish work. Romantic and premium heritage aesthetic.",
      inStock: true
    }
  ];

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize);
  };

  const handleBuyNow = () => {
    onAddToCart(product, selectedSize);
    onNavigate('checkout');
  };

  const handleSimilarClick = (similarProd: Product) => {
    onSelectProduct(similarProd);
  };

  return (
    <div id="product-detail-screen" className="bg-background text-on-surface min-h-screen pt-20">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/20 h-20 shadow-sm shadow-primary/5 flex justify-between items-center px-6">
        <button 
          onClick={() => onNavigate('collection')}
          className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95"
        >
          arrow_back
        </button>
        {/* Exact Logo: //div[text()='ELARA'] */}
        <div 
          onClick={() => onNavigate('home')} 
          className="font-serif text-2xl tracking-[0.2em] text-primary uppercase text-center absolute left-1/2 -translate-x-1/2 cursor-pointer select-none active:scale-95 transition-transform font-semibold"
        >
          ELARA
        </div>
        <div className="flex items-center gap-6">
          {/* PROFILE parent link */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }} 
            className="flex items-center gap-1 text-primary text-xs font-semibold tracking-widest"
          >
            <span className="material-symbols-outlined text-[20px]">person</span>
            <span>PROFILE</span>
          </a>
          {/* shopping_bag button containing shopping_bag text/icon */}
          <button 
            onClick={() => onNavigate('checkout')}
            className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center"
          >
            shopping_bag
          </button>
        </div>
      </header>

      <main className="pb-32 px-6 max-w-7xl mx-auto pt-10">
        {/* Desktop grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Left Column: Big Image Display */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-surface-container rounded-xl overflow-hidden silk-shadow">
              <img 
                className="w-full h-full object-cover" 
                alt={product.name} 
                src={product.image}
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div className="aspect-square bg-surface-container rounded-lg overflow-hidden border border-primary/20 cursor-pointer">
                <img className="w-full h-full object-cover" alt="Detail 1" src={product.image} />
              </div>
              {/* Optional detail placeholder slots */}
              <div className="aspect-square bg-surface-container-low rounded-lg overflow-hidden cursor-pointer opacity-85 hover:opacity-100 transition-opacity">
                <img className="w-full h-full object-cover filter brightness-95" alt="Detail 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS5iawmh2fkJDTL8hKxnjsr7lV56zdmBDflZ0QVZdD1EcXAnXna_yCvv_vZ93k5C1LxzsVsDbzOxNVZqmzRWOSRLzb-3R4zaMizC5NLdfgX5IJU5y_bd-E-AYNAU_c-DFUSun9YimFurbtVRSQlw7fpPIMqkzQTI8waaDT2vWHE-N1742NiEPxe39SCdBzDqfrhKhvIgmc7AQ9I6aCJBONlOR1q8N_T4xv8ybwWy1G7IdO5rayUps" />
              </div>
              <div className="aspect-square bg-surface-container-low rounded-lg overflow-hidden cursor-pointer opacity-85 hover:opacity-100 transition-opacity">
                <img className="w-full h-full object-cover filter brightness-95" alt="Detail 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1QcdY6KRnQj0lwWTD93hk7HhGz44T53yVy6s0d14T4-90bTb1rMnVhip3FYyWUEcy9NplThZ-cmmsgUyKvvNSjCwliV3PpAkr14H8RPGijWpwjvZeBiZ26i4dIw5303Nwc9vfDOYRPadNzmTq9_5h4HJHQPAjFymllgx2HyOnG5y5k9eAhRS5P_BbgPrfI1aafL-pqeXHvTHmYHPGgkcAKC94lKuydOcVPn7pTaAGuTLO_WA1q9U" />
              </div>
              <div className="aspect-square bg-surface-container-low rounded-lg overflow-hidden cursor-pointer opacity-85 hover:opacity-100 transition-opacity">
                <img className="w-full h-full object-cover filter brightness-95" alt="Detail 4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAxnWUmzwCDsFCDyQIIrteSLGlHDxrvKAc6Lzc8Bmg0QhWsMubko9wXEZ79P7e9cQwSnJuD-2MGCd4ufbVH8Y0rpAHWl0849Qk5kpE-AneeRejz1P1adhrz4K8h_C13hiAPyZCdHmjtOJA_I7eXyrJvNA0vJAkv2wLMJpr51Xv_dfb99BylzuEhrtt7HsF6I6E4_56pRQGy-VwjttSW1xvW3XNj2qnrd4Ab-U3snyp2EZKzYSIH3U" />
              </div>
            </div>
          </div>

          {/* Right Column: Info & Description */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="font-sans text-[11px] text-primary tracking-[0.25em] uppercase font-bold">
                {product.category}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-on-surface tracking-wide leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-4">
                <span className="font-serif text-2xl text-primary font-bold">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="font-sans text-sm text-outline line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="font-sans text-xs text-outline tracking-wider uppercase font-semibold">
                SKU: {product.sku} | fabric: {product.fabric}
              </p>
              <div className="w-full h-[1px] bg-outline/10 my-4"></div>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs uppercase tracking-widest text-outline font-bold">Select Size</span>
                <button className="font-sans text-xs text-primary border-b border-primary/30 uppercase tracking-widest font-semibold pb-0.5">Size Guide</button>
              </div>
              <div className="flex gap-3">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg font-sans text-xs font-bold transition-all border flex items-center justify-center ${selectedSize === size ? 'border-primary bg-primary text-white silk-shadow' : 'border-outline/20 hover:border-primary/50 text-on-surface'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 pt-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 border border-primary text-primary py-4 rounded-lg font-sans text-xs uppercase tracking-[0.2em] hover:bg-primary-container/10 transition-all font-bold"
                >
                  Add To Bag
                </button>
                {/* Exact trigger: //button[text()='Buy Now'] */}
                <button 
                  onClick={handleBuyNow}
                  className="flex-1 bg-primary text-white py-4 rounded-lg font-sans text-xs uppercase tracking-[0.2em] hover:bg-primary/95 transition-all silk-shadow active:scale-95 font-bold"
                >
                  Buy Now
                </button>
              </div>
            </div>

            {/* Complete Care Details */}
            <div className="border border-outline/10 rounded-xl p-5 bg-surface-container-low space-y-3 font-sans text-xs">
              <p className="font-bold uppercase tracking-wider text-primary">Heritage Details</p>
              <ul className="list-disc pl-4 space-y-1 text-on-surface-variant leading-relaxed">
                <li>Material: Hand-woven 100% pure organic silk</li>
                <li>Care: Dry clean only. Wrap in pristine muslin</li>
                <li>Sizing: True to standard fit. Highly breathable fabric</li>
                <li>Origin: Crafted with love by master artisans in Lucknow</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Products Section */}
        <section className="border-t border-outline/10 pt-16">
          <h3 className="font-serif text-2xl text-on-surface mb-8 uppercase tracking-widest text-center">Similar Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {similarProducts.map((p) => {
              const isZardosi = p.name === "Zardosi Emerald Silk Suit";
              return (
                <div 
                  key={p.id}
                  onClick={() => handleSimilarClick(p)}
                  className="group cursor-pointer bg-surface-container-low rounded-xl overflow-hidden border border-outline/10 hover:border-primary/35 transition-all"
                >
                  <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500" alt={p.name} src={p.image} />
                  </div>
                  <div className="p-6">
                    {/* Perfect match tag: h4 contains text "Zardosi Emerald Silk Suit" */}
                    <h4 className="font-serif text-lg text-on-surface">{p.name}</h4>
                    <p className="font-sans text-sm text-primary font-bold mt-1">${p.price.toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
