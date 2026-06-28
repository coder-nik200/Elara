import React, { useState } from 'react';
import { Product } from '../types';

interface CollectionPageProps {
  products: Product[];
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export default function CollectionPage({ products, onNavigate, onSelectProduct, onAddToCart }: CollectionPageProps) {
  const [selectedFabric, setSelectedFabric] = useState('All');
  const [selectedOccasion, setSelectedOccasion] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [sortBy, setSortBy] = useState('Latest');

  // Filter products matching "Suits", "Sarees" etc. for the premium feels, excluding accessories
  const displayProducts = products.filter(p => p.category !== 'Accessories');

  const filteredProducts = displayProducts.filter(p => {
    if (selectedFabric !== 'All' && p.fabric !== selectedFabric) return false;
    if (selectedOccasion !== 'All' && p.occasion !== selectedOccasion) return false;
    if (selectedColor !== 'All' && p.color !== selectedColor) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    return 0; // Default latest / sorting unchanged
  });

  const handleProductClick = (product: Product) => {
    onSelectProduct(product);
    onNavigate('product-detail');
  };

  return (
    <div id="collection-screen" className="bg-background text-on-surface min-h-screen pt-20">
      {/* TopAppBar header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/20 h-20 shadow-sm shadow-primary/5 flex justify-between items-center px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('home')}
            className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95"
          >
            menu
          </button>
          <span className="hidden md:block font-sans text-xs tracking-widest text-on-surface-variant uppercase font-semibold">Collection</span>
        </div>
        <h1 
          onClick={() => onNavigate('home')} 
          className="font-serif text-2xl tracking-widest text-primary uppercase text-center absolute left-1/2 -translate-x-1/2 cursor-pointer select-none active:scale-95 transition-transform"
        >
          ELARA
        </h1>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate('collection')}
            className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity"
          >
            search
          </button>
          {/* Exact selector button[@data-icon='shopping_bag'] */}
          <button 
            data-icon="shopping_bag"
            onClick={() => onNavigate('checkout')}
            className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity relative active:scale-95"
          >
            shopping_bag
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">2</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="pb-32 max-w-7xl mx-auto px-6">
        {/* Breadcrumbs & Count */}
        <nav className="flex flex-col md:flex-row justify-between items-start md:items-end mt-12 mb-6">
          <div className="flex flex-col gap-2">
            <ol className="flex items-center gap-2 font-sans text-[11px] text-outline uppercase tracking-wider">
              <li>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); onNavigate('home'); }} 
                  className="hover:text-primary transition-colors font-semibold"
                >
                  Home
                </a>
              </li>
              <li className="material-symbols-outlined text-[10px]">chevron_right</li>
              <li><a className="hover:text-primary transition-colors">Ethnic Wear</a></li>
              <li className="material-symbols-outlined text-[10px]">chevron_right</li>
              <li className="text-primary font-bold">Salwar Suits</li>
            </ol>
            <h2 className="font-serif text-3xl text-on-surface mt-1">The Heritage Suites</h2>
          </div>
          <p className="font-sans text-xs text-outline mt-4 md:mt-0 italic uppercase tracking-wider font-semibold">
            Showing {sortedProducts.length} of {displayProducts.length} products
          </p>
        </nav>

        {/* Sticky Filter Bar */}
        <section className="sticky top-20 z-40 bg-surface/90 backdrop-blur-md py-4 mb-10 border-y border-outline/10 px-4 md:px-0 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
            {/* Fabric Selector */}
            <select 
              value={selectedFabric}
              onChange={(e) => setSelectedFabric(e.target.value)}
              className="bg-transparent border border-outline/30 rounded-full px-5 py-2 font-sans text-xs text-on-surface-variant hover:border-primary hover:text-primary transition-all focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="All">All Fabrics</option>
              <option value="Pure Silk">Pure Silk</option>
              <option value="Cotton Muse">Cotton Muse</option>
              <option value="Organza">Organza</option>
              <option value="Velvet Gold">Velvet Gold</option>
            </select>

            {/* Occasion Selector */}
            <select 
              value={selectedOccasion}
              onChange={(e) => setSelectedOccasion(e.target.value)}
              className="bg-transparent border border-outline/30 rounded-full px-5 py-2 font-sans text-xs text-on-surface-variant hover:border-primary hover:text-primary transition-all focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="All">All Occasions</option>
              <option value="Festive">Festive</option>
              <option value="Bridal">Bridal</option>
              <option value="Casual">Casual</option>
            </select>

            {/* Color Selector */}
            <select 
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="bg-transparent border border-outline/30 rounded-full px-5 py-2 font-sans text-xs text-on-surface-variant hover:border-primary hover:text-primary transition-all focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="All">All Colors</option>
              <option value="Emerald Green">Emerald Green</option>
              <option value="Pearl White">Pearl White</option>
              <option value="Royal Blue">Royal Blue</option>
              <option value="Peach">Peach</option>
              <option value="Dusty Rose">Dusty Rose</option>
            </select>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="h-6 w-[1.5px] bg-outline/20"></div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-[11px] uppercase text-outline tracking-wider font-semibold">Sort By</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none font-sans text-xs text-primary font-bold focus:ring-0 cursor-pointer pr-6 py-0 focus:outline-none"
              >
                <option value="Latest">Latest Arrivals</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </section>

        {/* Product Grid - 2 Column Layout */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {sortedProducts.map((product) => (
            <div 
              key={product.id} 
              onClick={() => handleProductClick(product)}
              className="group cursor-pointer"
            >
              {/* Product Image Container (mandatory class) */}
              <div className="product-image-container relative aspect-[3/4] overflow-hidden bg-surface-container-low mb-4 rounded-xl silk-shadow">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
                  alt={product.name} 
                  src={product.image}
                />
                
                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product, 'S');
                      onNavigate('checkout');
                    }}
                    className="w-full py-4 bg-surface/90 backdrop-blur-md border border-primary/20 font-sans text-xs tracking-[0.2em] text-primary uppercase hover:bg-primary hover:text-white transition-all shadow-lg translate-y-4 group-hover:translate-y-0 duration-500 rounded font-bold"
                  >
                    Quick Add
                  </button>
                </div>

                {/* Wishlist Icon */}
                <button 
                  onClick={(e) => e.stopPropagation()} 
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-red-500 transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-lg">favorite</span>
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white shadow-sm"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                </div>
              </div>

              {/* Product Info below image */}
              <div className="text-center mt-3">
                <h4 className="font-serif text-lg text-on-surface tracking-wide">{product.name}</h4>
                <p className="font-sans text-sm text-primary font-bold mt-1">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
