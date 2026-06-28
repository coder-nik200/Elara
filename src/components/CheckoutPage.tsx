import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { motion } from 'motion/react';

interface CheckoutPageProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
}

export default function CheckoutPage({ cart, onUpdateQuantity, onRemoveFromCart, onClearCart, onNavigate }: CheckoutPageProps) {
  const [promoCode, setPromoCode] = useState('ELARA10');
  const [discountApplied, setDiscountApplied] = useState(true); // Default applied as in mockup
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Default suggestions for upsell
  const completeLookProducts = [
    {
      id: "prod-9",
      name: "Filigree Hoops",
      price: 50.00,
      sku: "EL-FLG-2024",
      category: "Accessories",
      fabric: "Gold Plated",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKLF2E-RFW16iBvMOW9WCdXjgNnI9gsuZdm37eJTmtNBvPZNp2ymzGbIiyHCMAb76XEeMvOORY1TVY8Acw2ujIKpcgow3VAsaVfSSPMHf_dgZZRLIiO_FWLLkFByD5mjz_PxUHxpsmSX_Nb3rZStKDe4dmxqOJExi7laVxaTDHwD8UICuXvK6yd8rfFGHhC54OnmYaNbqGkXpiNQn_HJGFDRzdruSVf2riWiDAFJGv38i1x6p29CU"
    },
    {
      id: "prod-10",
      name: "Silk Stole",
      price: 42.00,
      sku: "EL-STL-2024",
      category: "Accessories",
      fabric: "Pure Silk",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-V-BVn8u3UyBukRU43IOeQiTWxnMw3F2hDCWj_tVJp4uv5nbeyKEx95WtnRvX0wgCiS_xX9zn-YCfrGLdmZ6wwRoybrCEQrn9eo7nAsccknT5VA_Xvnx0ZVK7Ys7U8eLqxvhFT3qoKXngj-B4geBpF7ihIPMjw5lhWBZ4612WFhcSf2LDIAH62aFOsv0CAn7nJdszvm-944OjHuaC6wS89LwYf8sp2E-WBBpl_0l66yCSufEKrm8"
    }
  ];

  // Calculate pricing based on cart
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountRate = discountApplied ? 0.10 : 0;
  const discountAmount = subtotal * discountRate;
  const shippingAmount = 0; // Free
  const taxAmount = (subtotal - discountAmount) * 0.05; // GST 5%
  const total = subtotal - discountAmount + taxAmount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'ELARA10') {
      setDiscountApplied(true);
    } else {
      alert("Invalid Code");
    }
  };

  const handleCompleteOrder = async () => {
    if (cart.length === 0) return;
    
    const orderData = {
      customerName: "Alexandria Varma",
      customerEmail: "codesnippet17@gmail.com",
      address: "42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050",
      items: cart.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.selectedSize || 'S',
        image: item.product.image
      })),
      subtotal,
      discount: discountAmount,
      tax: taxAmount,
      total,
      paymentMethod: "Credit / Debit Card"
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (res.ok) {
        setOrderPlaced(true);
        onClearCart();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="checkout-screen" className="bg-background text-on-surface min-h-screen pt-20">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/20 h-20 shadow-sm shadow-primary/5">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-7xl mx-auto">
          <button 
            onClick={() => onNavigate('home')}
            className="text-primary hover:opacity-80 transition-opacity active:scale-95"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
          {/* Target Element: //h1[contains(text(), 'ELARA')] */}
          <h1 
            onClick={() => onNavigate('home')}
            className="font-serif text-2xl tracking-widest text-primary uppercase cursor-pointer select-none active:scale-95 transition-transform"
          >
            ELARA
          </h1>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate('collection')}
              className="text-on-surface-variant hover:opacity-80 transition-opacity"
            >
              <span className="material-symbols-outlined text-[24px]">search</span>
            </button>
            <div className="relative">
              <button 
                onClick={() => onNavigate('checkout')}
                className="text-primary hover:opacity-80 transition-opacity"
              >
                <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
              </button>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="pb-32 px-6 max-w-7xl mx-auto min-h-screen pt-12">
        {orderPlaced ? (
          <div className="text-center py-20 max-w-md mx-auto space-y-6">
            <span className="material-symbols-outlined text-[80px] text-secondary">check_circle</span>
            <h2 className="font-serif text-3xl">Order Placed Successfully</h2>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              Your order is being processed by our master tailors. You can track its status in your dashboard.
            </p>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="bg-primary text-white px-8 py-3.5 rounded font-sans text-xs tracking-widest uppercase font-bold w-full"
            >
              Go to My Account Dashboard
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Shopping Bag items & suggests */}
            <div className="lg:col-span-8 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl text-on-surface">Your Shopping Bag</h2>
                <span className="font-sans text-xs text-on-surface-variant uppercase tracking-widest font-bold">
                  {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="p-12 border border-dashed border-outline/25 rounded-xl text-center space-y-4">
                  <p className="font-sans text-sm text-on-surface-variant">Your shopping bag is empty.</p>
                  <button 
                    onClick={() => onNavigate('collection')}
                    className="bg-primary text-white px-6 py-3 rounded font-sans text-xs uppercase font-bold"
                  >
                    Shop Premium Suits
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div 
                      key={item.product.id} 
                      className="flex gap-6 p-4 bg-surface-container-lowest rounded-xl silk-shadow hover:shadow-lg transition-all duration-300 border border-outline/10"
                    >
                      <div className="w-28 h-36 bg-surface-container rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          className="w-full h-full object-cover" 
                          alt={item.product.name} 
                          src={item.product.image}
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif text-lg text-on-surface tracking-wide">{item.product.name}</h3>
                            <p className="font-sans text-sm text-primary font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                          </div>
                          <p className="text-[11px] text-on-surface-variant mt-1 uppercase font-semibold tracking-wider font-sans opacity-85">
                            {item.product.fabric} • {item.product.color}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center border border-outline/20 rounded-full px-3 py-1 gap-4 bg-background">
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="hover:text-primary transition-colors flex items-center"
                            >
                              <span className="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <span className="font-sans text-xs font-bold text-on-surface">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="hover:text-primary transition-colors flex items-center"
                            >
                              <span className="material-symbols-outlined text-sm">add</span>
                            </button>
                          </div>
                          <div className="flex gap-4">
                            <button className="flex items-center gap-1 text-[10px] font-sans text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest font-bold">
                              <span className="material-symbols-outlined text-sm">favorite</span>
                              <span>Wishlist</span>
                            </button>
                            <button 
                              onClick={() => onRemoveFromCart(item.product.id)}
                              className="text-on-surface-variant hover:text-red-500 transition-colors"
                            >
                              <span className="material-symbols-outlined text-lg">delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Suggestions */}
              <div className="mt-10">
                <p className="font-sans text-xs text-on-surface-variant uppercase tracking-widest mb-4 font-bold">Complete the look</p>
                <div className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar">
                  {completeLookProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => onNavigate('collection')}
                      className="min-w-[150px] max-w-[150px] group cursor-pointer"
                    >
                      <div className="aspect-[3/4] bg-surface-container rounded-lg mb-2 overflow-hidden silk-shadow">
                        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={p.name} src={p.image} />
                      </div>
                      <p className="font-sans text-[11px] uppercase tracking-widest text-on-surface font-semibold truncate">{p.name}</p>
                      <p className="font-sans text-xs text-primary font-bold mt-1">${p.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Pricing Summary & Secure Checkout Drawer */}
            <div className="lg:col-span-4 space-y-6">
              {/* Coupon Card */}
              <div className="bg-surface-container-low p-5 rounded-xl border border-outline/15">
                <p className="font-sans text-xs text-on-surface mb-3 uppercase tracking-widest font-bold">Promo Code</p>
                <div className="flex gap-2">
                  <input 
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-white border border-outline/25 rounded-lg px-4 py-3 font-sans text-xs tracking-wider focus:border-primary focus:ring-0 uppercase focus:outline-none" 
                    placeholder="ELARA10" 
                    type="text"
                  />
                  <button 
                    onClick={handleApplyPromo}
                    className="bg-primary text-white px-6 rounded-lg font-sans text-xs uppercase font-semibold hover:bg-primary/95 transition-colors active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <p className="text-[11px] text-secondary mt-2.5 flex items-center gap-1 font-sans font-semibold">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    <span>'ELARA10' applied. You saved ${(subtotal * 0.1).toFixed(2)}!</span>
                  </p>
                )}
              </div>

              {/* Summary Card */}
              <div className="bg-surface-container-lowest p-6 rounded-xl silk-shadow border border-outline/10">
                <h3 className="font-serif text-xl text-on-surface mb-6">Summary</h3>
                <div className="space-y-4 font-sans text-xs">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-secondary">
                      <span>Discount (10%)</span>
                      <span className="font-bold">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Estimated Shipping</span>
                    <span className="uppercase text-secondary font-bold">Free</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Tax (GST 5%)</span>
                    <span className="font-bold">${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="pt-4 border-t border-outline/10 flex justify-between items-end">
                    <span className="font-serif text-lg text-on-surface">Total</span>
                    <span className="font-serif text-2xl text-primary font-bold">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Secure Checkout step drawer with target button */}
              <div className="bg-surface-container-lowest p-6 rounded-xl silk-shadow border border-outline/10 space-y-6">
                <h3 className="font-serif text-lg text-on-surface border-b border-outline/10 pb-3 uppercase tracking-wider">Secure Checkout</h3>
                
                {/* Accordion step 1: Identity */}
                <div className="border border-outline/10 rounded-lg overflow-hidden">
                  <div 
                    onClick={() => setActiveStep(1)}
                    className={`p-3 cursor-pointer flex justify-between items-center ${activeStep === 1 ? 'bg-primary-container/10' : 'bg-background'}`}
                  >
                    <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface">1. Identity</span>
                    <span className="material-symbols-outlined text-sm">{activeStep === 1 ? 'expand_less' : 'expand_more'}</span>
                  </div>
                  {activeStep === 1 && (
                    <div className="p-4 bg-background border-t border-outline/5 space-y-3">
                      {/* Exact target button: Login to your account */}
                      <button 
                        onClick={() => onNavigate('dashboard')}
                        className="w-full p-3 border border-primary bg-primary-container/5 rounded-xl flex items-center gap-3 text-left hover:bg-primary-container/10 transition-all font-sans"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-sm">person</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-on-surface">Login to your account</p>
                          <p className="text-[10px] text-on-surface-variant">Fast checkout & history</p>
                        </div>
                        <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                      </button>
                      
                      <div className="p-3 border border-outline/20 rounded-xl flex items-center gap-3 cursor-pointer hover:border-primary/50 transition-colors">
                        <div className="w-8 h-8 bg-surface-variant rounded-full flex items-center justify-center text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">shopping_cart_checkout</span>
                        </div>
                        <div className="flex-grow">
                          <p className="text-xs font-bold text-on-surface">Continue as Guest</p>
                          <p className="text-[10px] text-on-surface-variant">No account needed</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion step 2: Shipping Address */}
                <div className="border border-outline/10 rounded-lg overflow-hidden">
                  <div 
                    onClick={() => setActiveStep(2)}
                    className={`p-3 cursor-pointer flex justify-between items-center ${activeStep === 2 ? 'bg-primary-container/10' : 'bg-background'}`}
                  >
                    <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface">2. Shipping Address</span>
                    <span className="material-symbols-outlined text-sm">{activeStep === 2 ? 'expand_less' : 'expand_more'}</span>
                  </div>
                  {activeStep === 2 && (
                    <div className="p-4 bg-background border-t border-outline/5 space-y-3 font-sans text-xs">
                      <div className="p-3 border border-primary bg-primary-container/5 rounded-xl">
                        <p className="font-bold uppercase tracking-wide text-[10px] mb-1">Home</p>
                        <p className="font-bold text-on-surface">Alexandria Varma</p>
                        <p className="text-[11px] text-on-surface-variant leading-relaxed">
                          42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion step 3: Payment Method */}
                <div className="border border-outline/10 rounded-lg overflow-hidden">
                  <div 
                    onClick={() => setActiveStep(3)}
                    className={`p-3 cursor-pointer flex justify-between items-center ${activeStep === 3 ? 'bg-primary-container/10' : 'bg-background'}`}
                  >
                    <span className="font-sans text-xs font-bold uppercase tracking-wider text-on-surface">3. Payment Method</span>
                    <span className="material-symbols-outlined text-sm">{activeStep === 3 ? 'expand_less' : 'expand_more'}</span>
                  </div>
                  {activeStep === 3 && (
                    <div className="p-4 bg-background border-t border-outline/5 space-y-3 font-sans text-xs">
                      <div className="p-3 border border-primary bg-primary-container/5 rounded-xl flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-sm">credit_card</span>
                        <div className="flex-1">
                          <p className="font-bold">Credit / Debit Card</p>
                          <p className="text-[10px] text-on-surface-variant">Securely handled by Stripe</p>
                        </div>
                        <div className="text-[8px] bg-outline-variant px-1.5 py-0.5 rounded font-bold">VISA</div>
                      </div>
                    </div>
                  )}
                </div>

                <button 
                  onClick={handleCompleteOrder}
                  className="w-full bg-primary text-white py-4 rounded-lg font-sans text-xs uppercase tracking-[0.2em] hover:bg-primary/95 transition-all silk-shadow active:scale-[0.98] flex items-center justify-center gap-2 font-bold"
                >
                  <span className="material-symbols-outlined text-sm">verified_user</span>
                  <span>Complete Order</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar with exact target elements */}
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
          onClick={() => onNavigate('checkout')}
          className="flex flex-col items-center justify-center text-primary bg-primary-container/10 rounded-full px-4 py-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">favorite</span>
          <span className="font-sans text-[10px] font-semibold mt-1">WISHLIST</span>
        </div>
        {/* Exact target: //span[text()='PROFILE']/parent::div */}
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]">person</span>
          <span className="font-sans text-[10px] font-semibold mt-1">PROFILE</span>
        </div>
      </nav>
    </div>
  );
}
