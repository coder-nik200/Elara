import React, { useState, useEffect } from 'react';
import { Product, Order } from '../types';

interface DashboardPageProps {
  products: Product[];
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
  onSelectProduct: (product: Product) => void;
}

export default function DashboardPage({ products, onNavigate, onSelectProduct }: DashboardPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState('orders');

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleOrderProductClick = (productId: string) => {
    // Find the product in catalog
    const prod = products.find(p => p.id === productId) || products[0];
    onSelectProduct(prod);
    onNavigate('product-detail');
  };

  return (
    <div id="dashboard-screen" className="bg-background text-on-surface min-h-screen pt-20">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/20 h-20 shadow-sm shadow-primary/5 flex justify-between items-center px-6">
        <button 
          onClick={() => onNavigate('home')}
          className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95"
        >
          menu
        </button>
        {/* Exact Logo tag & text: //div[text()='ELARA'] */}
        <div 
          onClick={() => onNavigate('home')} 
          className="font-serif text-2xl tracking-[0.25em] text-primary uppercase text-center absolute left-1/2 -translate-x-1/2 cursor-pointer select-none active:scale-95 transition-transform font-semibold"
        >
          ELARA
        </div>
        <div className="flex items-center gap-6">
          <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
            search
          </button>
          {/* Exact target: //span[text()='shopping_bag'] */}
          <span 
            onClick={() => onNavigate('checkout')}
            className="material-symbols-outlined cursor-pointer text-primary hover:opacity-85 active:scale-95 text-[24px]"
          >
            shopping_bag
          </span>
        </div>
      </header>

      <main className="pb-32 px-6 max-w-7xl mx-auto pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Welcome profile bar */}
          <div className="lg:col-span-12 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center text-primary font-serif text-2xl font-bold">
                AV
              </div>
              <div>
                <h2 className="font-serif text-2xl text-on-surface">Namaste, Alexandria Varma</h2>
                <p className="font-sans text-xs text-outline tracking-wider uppercase font-semibold mt-1">
                  Privé Gold Member • Since Oct 2024
                </p>
              </div>
            </div>
            <div className="bg-primary/5 border border-primary/25 rounded-xl px-6 py-4 text-center md:text-right">
              <p className="font-sans text-[10px] text-primary uppercase tracking-wider font-bold">Privé Reward Balance</p>
              <h3 className="font-serif text-xl text-primary font-semibold mt-1">12,450 Points</h3>
            </div>
          </div>

          {/* Left panel options list */}
          <div className="lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow h-fit space-y-2">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-colors text-left ${activeTab === 'orders' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-on-surface-variant'}`}
            >
              <span className="material-symbols-outlined text-sm">local_shipping</span>
              <span>Recent Orders</span>
            </button>
            <button 
              onClick={() => setActiveTab('addresses')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-colors text-left ${activeTab === 'addresses' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-on-surface-variant'}`}
            >
              <span className="material-symbols-outlined text-sm">home_pin</span>
              <span>Saved Addresses</span>
            </button>
            <button 
              onClick={() => setActiveTab('prive')}
              className={`w-full flex items-center gap-3 p-3 rounded-lg font-sans text-xs font-bold uppercase tracking-wider transition-colors text-left ${activeTab === 'prive' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-on-surface-variant'}`}
            >
              <span className="material-symbols-outlined text-sm">star</span>
              <span>Privé Loyalty Program</span>
            </button>
          </div>

          {/* Right Panel View */}
          <div className="lg:col-span-8">
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-on-surface border-b border-outline/10 pb-3">Your Purchase History</h3>
                
                {orders.length === 0 ? (
                  <p className="text-xs text-outline italic">No order history available.</p>
                ) : (
                  orders.map((ord) => {
                    const isEla88291 = ord.id === "ELA-88291";
                    
                    return (
                      <div 
                        key={ord.id}
                        className="bg-surface-container-lowest p-5 rounded-xl border border-outline/10 silk-shadow space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-outline/10 pb-3 gap-2">
                          <div className="flex items-center gap-2">
                            {/* Exact tag and pattern match: span[text()='Order #ELA-88291'] */}
                            <span className="font-sans text-xs text-primary font-bold tracking-widest uppercase">
                              Order #{ord.id}
                            </span>
                            {/* Sibling h4 for clicking to enter Detail page */}
                            <h4 
                              onClick={() => handleOrderProductClick(ord.items[0]?.productId)}
                              className="font-serif text-sm text-on-surface cursor-pointer hover:text-primary hover:underline transition-all"
                            >
                              {ord.items[0]?.name || "Heritage Silk Ensemble"}
                            </h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-sans self-start ${ord.status === 'DELIVERED' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                            {ord.status === 'PENDING' ? 'IN TRANSIT' : ord.status}
                          </span>
                        </div>

                        {/* Order info */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                          <div>
                            <p className="text-outline uppercase text-[10px] tracking-wide">Placed On</p>
                            <p className="font-semibold text-on-surface mt-1">
                              {new Date(ord.date).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-outline uppercase text-[10px] tracking-wide">Total Price</p>
                            <p className="font-semibold text-primary font-bold mt-1">${ord.total.toFixed(2)}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-outline uppercase text-[10px] tracking-wide">Ship To</p>
                            <p className="text-on-surface-variant truncate mt-1 leading-relaxed">{ord.address}</p>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="pt-2">
                          <p className="font-sans text-[10px] text-outline uppercase tracking-wider mb-2 font-bold">Items</p>
                          <div className="flex gap-4 items-center">
                            {ord.items.map((item, idx) => (
                              <div key={idx} className="flex gap-3 items-center p-2 bg-surface-container-low rounded-lg w-full">
                                <img 
                                  className="w-10 h-12 object-cover rounded" 
                                  alt={item.name} 
                                  src={item.image} 
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-medium text-on-surface truncate font-serif">{item.name}</p>
                                  <p className="text-[10px] text-on-surface-variant mt-0.5 uppercase font-sans">Qty: {item.quantity} • Size: {item.size}</p>
                                </div>
                                <span className="font-sans text-xs text-primary font-bold">${item.price.toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-on-surface border-b border-outline/10 pb-3">Your Saved Delivery Addresses</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border border-primary bg-primary-container/5 rounded-xl p-5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[10px] text-primary font-bold uppercase tracking-wider bg-primary/10 px-2.5 py-0.5 rounded-full">Primary</span>
                      <span className="material-symbols-outlined text-primary text-sm">home</span>
                    </div>
                    <p className="font-sans text-xs font-bold">Home</p>
                    <p className="font-serif text-sm">Alexandria Varma</p>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'prive' && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-on-surface border-b border-outline/10 pb-3">Elara Privé Privileges</h3>
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/25 rounded-xl p-6 space-y-4">
                  <p className="font-serif text-xl italic text-primary">Your Gold Member Privileges</p>
                  <ul className="list-disc pl-5 font-sans text-xs text-on-surface-variant space-y-2 leading-relaxed">
                    <li>Complimentary Stitching and Custom Adjustments on all Suits</li>
                    <li>Priority Access to the upcoming Autumn / Winter '24 collections</li>
                    <li>Invitations to Private Flagship Boutique Showings</li>
                    <li>Double Points on all Hand-painted Organza Saris</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar with exact targets */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-lg border-t border-outline/20 shadow-[0_-4px_20px_rgba(119,90,25,0.08)] flex justify-around items-center py-3.5 px-4 rounded-t-xl">
        {/* Exact target: //span[text()='SHOP']/parent::div */}
        <div 
          onClick={() => onNavigate('collection')}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">storefront</span>
          <span className="font-sans text-[10px] font-semibold mt-1">SHOP</span>
        </div>
        <div 
          onClick={() => onNavigate('collection')}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">favorite</span>
          <span className="font-sans text-[10px] font-semibold mt-1">WISHLIST</span>
        </div>
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-primary bg-primary-container/10 rounded-full px-4 py-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">person</span>
          <span className="font-sans text-[10px] font-semibold mt-1">PROFILE</span>
        </div>
      </nav>
    </div>
  );
}
