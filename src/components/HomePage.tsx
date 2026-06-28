import React, { useState } from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface HomePageProps {
  products: Product[];
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export default function HomePage({ products, onNavigate, onSelectProduct, onAddToCart }: HomePageProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // New Arrivals
  const newArrivals = products.filter(p => p.isNewArrival);

  // Quick Add handler
  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product, 'S'); // Default Quick Add size is S
    onNavigate('checkout');
  };

  const handleProductClick = (product: Product) => {
    onSelectProduct(product);
    onNavigate('product-detail');
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="home-screen" className="bg-background text-on-surface min-h-screen">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/10 h-20 shadow-sm shadow-primary/5">
        <nav className="flex justify-between items-center px-6 h-20 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button 
              id="admin-btn"
              onClick={() => onNavigate('admin')}
              className="text-primary hover:opacity-80 transition-opacity font-sans text-xs tracking-widest font-semibold uppercase"
            >
              ADMIN
            </button>
          </div>
          <h1 
            onClick={() => onNavigate('home')} 
            className="font-serif text-2xl tracking-[0.25em] text-primary uppercase cursor-pointer active:scale-95 transition-transform"
          >
            ELARA
          </h1>
          <div className="flex items-center gap-6">
            {/* Header Shopping Bag */}
            <button 
              onClick={() => onNavigate('checkout')}
              className="text-primary hover:opacity-80 transition-opacity flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
            </button>
            {/* PROFILE Parent link */}
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }} 
              className="hidden md:flex items-center gap-1 text-primary text-xs font-semibold tracking-widest"
            >
              <span className="material-symbols-outlined text-[20px]">person</span>
              <span>PROFILE</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-[680px] overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover scale-105 animate-[pulse_8s_infinite]" 
            alt="Hero Banner of luxury emerald silk sari" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgovGtoU8kHLnyxjN0Mr2qRJoL5GHWabBKAfM4xl2kHv2_ZW-4tU7KZnAcLxnHKLnhz6eFPRVD-ZL_XlA1MXpHgkO9c8VgzTJytq7vXrk3dkkWoGMmQOkISuYdM0RhojHSheakiHN38EqO0eX6DfLYpR807PKm30iQHg2fxnrUi1XaHq1gRKg1JK2omM58k13v4e659fO6sczuFyfMo1nLkRqS6IbyRU2hn-NRTxdG5bAraGzWT6M"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent"></div>
        </div>
        <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 max-w-7xl mx-auto text-white">
          <div className="max-w-2xl space-y-4">
            <span className="font-sans text-xs tracking-[0.3em] uppercase opacity-90">Autumn / Winter '24</span>
            <h2 className="font-serif text-5xl md:text-6xl leading-tight">
              Heritage <br/>
              <span className="italic font-normal">Reimagined</span>
            </h2>
            <p className="font-sans text-sm md:text-base opacity-90 max-w-md leading-relaxed">
              Discover our new Chikankari and Silk collection, where ancestral craftsmanship meets contemporary precision.
            </p>
            <div className="pt-4 flex gap-4">
              <button 
                onClick={() => onNavigate('collection')}
                className="bg-primary text-white px-8 py-3.5 font-sans text-xs font-bold tracking-widest hover:bg-primary/95 transition-all silk-shadow active:scale-95"
              >
                EXPLORE COLLECTION
              </button>
              <button className="border border-white/55 text-white px-8 py-3.5 font-sans text-xs tracking-widest backdrop-blur-sm hover:bg-white/10 transition-all">
                THE FILM
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Fabric */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-on-surface uppercase tracking-widest">Shop by Fabric</h2>
          <div className="w-16 h-[1.5px] bg-primary mx-auto mt-2"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div 
            onClick={() => onNavigate('collection')} 
            className="group relative overflow-hidden aspect-[3/4] rounded-lg cursor-pointer silk-shadow-hover"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Pure Silk fabric close-up" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS5iawmh2fkJDTL8hKxnjsr7lV56zdmBDflZ0QVZdD1EcXAnXna_yCvv_vZ93k5C1LxzsVsDbzOxNVZqmzRWOSRLzb-3R4zaMizC5NLdfgX5IJU5y_bd-E-AYNAU_c-DFUSun9YimFurbtVRSQlw7fpPIMqkzQTI8waaDT2vWHE-N1742NiEPxe39SCdBzDqfrhKhvIgmc7AQ9I6aCJBONlOR1q8N_T4xv8ybwWy1G7IdO5rayUps"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full">
              <span className="font-sans text-xs text-white tracking-widest uppercase font-semibold">Pure Silk</span>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('collection')} 
            className="group relative overflow-hidden aspect-[3/4] rounded-lg cursor-pointer silk-shadow-hover"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Cotton Muse Chikankari embroidery" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAxnWUmzwCDsFCDyQIIrteSLGlHDxrvKAc6Lzc8Bmg0QhWsMubko9wXEZ79P7e9cQwSnJuD-2MGCd4ufbVH8Y0rpAHWl0849Qk5kpE-AneeRejz1P1adhrz4K8h_C13hiAPyZCdHmjtOJA_I7eXyrJvNA0vJAkv2wLMJpr51Xv_dfb99BylzuEhrtt7HsF6I6E4_56pRQGy-VwjttSW1xvW3XNj2qnrd4Ab-U3snyp2EZKzYSIH3U"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full">
              <span className="font-sans text-xs text-white tracking-widest uppercase font-semibold">Cotton Muse</span>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('collection')} 
            className="group relative overflow-hidden aspect-[3/4] rounded-lg cursor-pointer silk-shadow-hover"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Organza translucent fabric" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVzjmO4Mz66RuvwhGgylD5qAqNHA4OFQssn-3hHMfk98eesbMa4CFP0tZIGqmTw5Of0906HfNqd33z-7N8bZOXFUcg3hOM8XFu1Geaf0lKMEOvuKMH9nzYOhqTMeYLmD5muz8xJVJhJ7BYgmBQ-DZixOgVPZuDsp1JVLV5Rg89BEg-N2Scv8ypbLRimPp18E8dZoeHZFUleg3RVlTprVqPCk6tzwVhl1gA1H9TZdBlz6vz4lAf8M0"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full">
              <span className="font-sans text-xs text-white tracking-widest uppercase font-semibold">Organza</span>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('collection')} 
            className="group relative overflow-hidden aspect-[3/4] rounded-lg cursor-pointer silk-shadow-hover"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt="Velvet Gold Navy draping" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1QcdY6KRnQj0lwWTD93hk7HhGz44T53yVy6s0d14T4-90bTb1rMnVhip3FYyWUEcy9NplThZ-cmmsgUyKvvNSjCwliV3PpAkr14H8RPGijWpwjvZeBiZ26i4dIw5303Nwc9vfDOYRPadNzmTq9_5h4HJHQPAjFymllgx2HyOnG5y5k9eAhRS5P_BbgPrfI1aafL-pqeXHvTHmYHPGgkcAKC94lKuydOcVPn7pTaAGuTLO_WA1q9U"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-full">
              <span className="font-sans text-xs text-white tracking-widest uppercase font-semibold">Velvet Gold</span>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Edits */}
      <section className="bg-surface-container-low py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <span className="font-sans text-xs text-primary tracking-widest uppercase font-semibold">Curated Edits</span>
            <h2 className="font-serif text-3xl text-on-surface">The Signature House</h2>
          </div>
          <button 
            onClick={() => onNavigate('collection')} 
            className="font-sans text-xs text-primary border-b border-primary/30 hover:border-primary pb-1 uppercase tracking-widest font-semibold"
          >
            View All Stories
          </button>
        </div>
        <div className="flex gap-6 overflow-x-auto px-6 hide-scrollbar max-w-7xl mx-auto pb-4">
          <div 
            onClick={() => onNavigate('collection')}
            className="flex-none w-[80vw] md:w-[45vw] group cursor-pointer"
          >
            <div className="relative aspect-[16/9] overflow-hidden silk-shadow rounded-lg">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Bridal lehenga detail" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7X71Kc0n95Y11gBd0HRGujA9F8dWfRvMhqDyxtkiVsN5rYcBweUAQagkAhqdb_XS1HddG7rAsNqB0QDS2dR34256rvjSNiAlLW78w6R3BnC82SBGI93JAmdpS2LfUjWxx_7SSrkRe4a9a_k7CnMaWaozAzeW7YKaUzmgmto2N0_9TJRn8Z11X6Fx22qNhR5j_O5bai1BZwKSZSVYpR8wWCjKv0evO5N_cex_fpbPf4p0e48KE-cE"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel p-6 text-center border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md">
                  <h3 className="font-serif text-lg text-primary uppercase mb-2">Bridal Collection</h3>
                  <span className="font-sans text-xs text-on-surface-variant tracking-widest uppercase font-bold">Enter Boutique</span>
                </div>
              </div>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('collection')}
            className="flex-none w-[80vw] md:w-[45vw] group cursor-pointer"
          >
            <div className="relative aspect-[16/9] overflow-hidden silk-shadow rounded-lg">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Festive wear edit" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbH16RDiRS4ZcNDUF7IYriPJx3DHhyNLti9GTNjzbjkf4FMfoe9iIVymRpaMPoaaoSbgxYgs6IDjupj9I0mmCcomxM5fUPT6Uvy8hZbykZFI4Sv8Df6q_hS-d_WI3GmN5575GmaIKKw1zY--CpABcn0h85CwiYxJYlszgPp1w9J0BaG1Pvtyp6FVJTSgtwHRZrEY-vtbs_OmbnnbJVmTNrqyewKFowV3-BuULuylImu8OVRE2Elik"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-panel p-6 text-center border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md">
                  <h3 className="font-serif text-lg text-primary uppercase mb-2">Festive Edit</h3>
                  <span className="font-sans text-xs text-on-surface-variant tracking-widest uppercase font-bold">Explore Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Grid with exact selectors */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-12">
          <h2 className="font-serif text-3xl text-on-surface uppercase tracking-[0.2em] mb-2">New Arrivals</h2>
          <p className="font-sans text-xs tracking-widest text-on-surface-variant uppercase">The latest expressions of Heritage Luxe</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {newArrivals.slice(0, 4).map((product) => {
            const isEmeraldSuite = product.name === "Emerald Silk Suite";
            return (
              <div 
                key={product.id} 
                onClick={() => handleProductClick(product)}
                className="group cursor-pointer flex flex-col h-full"
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-4 silk-shadow rounded-xl bg-surface-container-low">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt={product.name} 
                    src={product.image}
                  />
                  {/* Favorite badge */}
                  <div className="absolute top-4 right-4">
                    <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full text-primary hover:bg-white transition-colors shadow-sm">
                      <span className="material-symbols-outlined text-sm">favorite</span>
                    </button>
                  </div>
                  {/* Quick Add overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/60 to-transparent">
                    <button 
                      onClick={(e) => handleQuickAdd(e, product)}
                      className="w-full bg-white text-primary font-sans text-xs font-bold py-3.5 uppercase tracking-widest hover:bg-primary-container hover:text-white transition-colors rounded"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="text-center mt-2 flex-grow flex flex-col justify-between">
                  <h4 className="font-serif text-lg text-on-surface">{product.name}</h4>
                  <p className="font-sans text-sm text-primary font-bold mt-1">${product.price.toFixed(2)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Best Sellers (Bento Layout) */}
      <section className="bg-surface py-20 border-t border-outline/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <span className="font-sans text-xs text-primary tracking-[0.4em] uppercase font-semibold">The Favorites</span>
            <h2 className="font-serif text-3xl text-on-surface uppercase mt-1">Best Sellers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[1000px] md:h-[600px]">
            <div 
              onClick={() => onNavigate('collection')}
              className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-xl cursor-pointer"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Classic Banarasi model shot" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJBA82DrkPaSgxt1ttd5Vfc8FIGsG5Bj0F4XMbCzay1VgDJruIFQdXEABwypU7GBGpGw-agCOQ8DBVc5fVJHdiehRh1oKz7KUAzJ7n7fIj8m7sda7clfAQgbQAySJN7Pldn_nU5-IGfjrmn963XUP2ROLRhw4GyxAgb6vFm1rBOWzwH9AcBTFV1Bzg7LxaEsov8Kordvuc-dBBiYBNWH5uTE0AgLJjCpQCrqvWLL4TUVWIkYNwVME"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-serif text-3xl text-white mb-4">Classic Banarasi</h3>
                <button className="bg-white text-primary px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                  Shop Heritage
                </button>
              </div>
            </div>

            <div 
              onClick={() => onNavigate('collection')}
              className="relative group overflow-hidden rounded-xl cursor-pointer"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Mustard silk details" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjGGiOdINkyK0lS7s2NmiAh8w7r5NtYLhrXEjuQgntu8Y441ZqIq9eR9fBDsoQy21TdlPaDc5CFgUODirJmXrroRppBC0RJSYlXQjqkJqK-JnuYAczaRbhENk4TQf2dPJEtAbEzrlQ0FAIpTtZDDKTQci33Jp8VZ5p2i1YyDWVABcVGEnUB46-wJOHDocRkL7UO_MRztQ_ou3Jp9fC5AYH27YGEoYk0iPSJVTiutwo1zF3btb63Ss"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="glass-panel p-3 rounded-full text-primary">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div 
              onClick={() => onNavigate('collection')}
              className="relative group overflow-hidden rounded-xl cursor-pointer"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Velvet clutch and accessories" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy2qCRz7wJKKx_J5OLx3PAaq-6hhb1FTKGP0msP-2upG-fPvtIITAEpr1Hiwhjn6qVhl4Mxvyn_snOvUSqwrbBrD3A9S2kYe-rwKwxgJXBoYFUE1-_5ur2MPxR-R8psfg9QUUBtOI2xyR2XEb_8LPQcxv2ucLUfG5YuBAnU_27IvJSNsvBcUSZ5r_9w1iOH8GIUT0NR7iqi32G__xQfwDFBzgLIyrJNlpGrsW9o7fu2V4JWdKbPgg"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="glass-panel p-3 rounded-full text-primary">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>

            <div 
              onClick={() => onNavigate('collection')}
              className="md:col-span-2 relative group overflow-hidden rounded-xl cursor-pointer"
            >
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                alt="Modern Organza model walking" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBncRfuLEyZavZWuFikZRqHCdTCSJMyfpmwDZdSTvT-oxDCF1tmi7y5pQbAdfZgfSi5hVl3gdJL2WKqqttOkTOlsncvPTcnmWNloxJBVphnzbVUH45bRG8LdWfANYLhtbhIHxN5lDPF6rC8Jn3hf9X8XqL8aeuahICmCmOzBRhGmQ85xeLSoD-V6IIrqpytiKdLVvr1RJgMw-VhM_7A92qJXINuOXWVzbmHvrDumJnPBvtxZWKzF4Y"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="font-serif text-xl text-white tracking-wide">Modern Organza Edit</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-20 border-t border-outline/10">
        <div className="text-center mb-12">
          <p className="font-sans text-xs text-primary tracking-widest uppercase mb-2">Follow the Journey</p>
          <h2 className="font-serif text-2xl text-on-surface">@ELARA_ETHNICS</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-0">
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="Instagram flat-lay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4aAmnMKecNgDkexbxL-Y74-gzLNn45NA-5NkBm8PWM3MfO08gmnQoXko23DNF4UOORtSFcznwnns_mwnq-kq8kzpgpWi2aSQOhmBnuLXCEVlxj5BTSuP6VBfwqZUwYc7eY1M0HdGQgoZOIVrpDRdfZCazrAwM9-kzJNO3LJAJwpoKfeLMbLHfF-wM-yk_a2gx1TcFbesWCUpnPjgI1oVNkX3asHafUePLCOiC3GJUXDHGdVjwXCw" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="London street style jacket" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKP_7gLN9L7yM4bVqHKaF56QCxKhRBWDBqz3RLcuvttM6uvLk1b48ReIeJAEN99qyV3rjYUTudtscrXQ2dy5BtSxBtSAbfSUGF3uGJ6VIRfnm4P0H8o41NxxF0stqsC-I6LfCkyNxABz7JhgzkQGy62q328TnYkw6ALELSCFG0jwFo-mxRD4vW9yNJT1MlvA3GEeI_B8rYyCKWxKpbuso3qcAX4G-0DeCucTk9x1RMoNZeYJb4Yew" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="Tailor working zardozi embroidery" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR1msyTBI71IP7341AKHQYb0bBCMZBZZbRbec_XJ5CJPCIETPzo6P0tZJnfnP4vcX4bIlTQ2r3MiU_kIVeaaQwVAJKmD5b1c6A6abdXYih7Phn6Fe7WAD2zf6gtmMv_l9_GOxDkepJdCH7dl71pJGArtIJuonGn5jNjl2xIP87rbDRlTINmkEOMM8ae7NmqEwM7nonPbguu--67WjyURefeGEjO02cHZyCm3l4S72QyW-l8HNJ3F4" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="Model silhouette with gold earrings" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSHQb7n97zNi5wsccDgPsfJVe3XoIWSMfmv4uV0oOQNWW7w_0yyC0GeDGUnFQyxNhKtjokuUrkKcfYijzPN9N_iKIW_vfsaAHaW5sG0RivZXzAkAld-h726p8KN4A_JaoTG5Kdns9rn25SiGVrJXq8GjqOuKguUZ0KbnuwWSx6VjnaN7NidSbySNSMR_CvxHQtXa8V1jCrnLOtoQVEbgl3fRZ8bVtD_qoTC2m6r73yosJu5BbHyNY" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="Stacked golden silk saris" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEBG7jlQRJNNGDO6X__Ia-EkMTky0IdUdlMgs3LN45bA3z0_gi80fovVfhBhWXn49sDh6ADh-9PVT4lGTz4TLkq0QpWR9uuzZjukCXuArCw2JOEwQWKeKnIoLSFmHXjAGVF2EOMeDzcTNOdeDen4Fffx2XBJs2DyejmIHuN-qjiQ6A_J4Tart7Kiup0tcDAZ9otOixYxiIKO_adqBuEPfdvx8z7yJJeS3kXcdihXsOZyuSUaFwXKA" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
          <div className="aspect-square relative group overflow-hidden cursor-pointer">
            <img className="w-full h-full object-cover" alt="Flagship boutique interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs7MJuL98Zb-pIWczI2yuokPeEVccV16E0Pe8gYikNR5RnYli2Z1E-hNOttHA5-_wCpvzzTzWgTe8Bxbtv9brz_OW6YCkcn9LCW9pESQWTOU-eh5jeFpa409zvU1tVGxFLDpQmAX0b3ERjGJqIUXUzjY1mMwXgK5m0G8KzXM20jjrTaIm7ZHypMWo4_kVEu4Mfc8JxZeZc7sWOxqncgWWVVwpJv8IyUQD3i6IqjzLSfF_zHNgd6D0" />
            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[32px]">favorite</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-surface-container-highest py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl text-primary mb-4 uppercase tracking-widest">Join the Inner Circle</h2>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant mb-8 uppercase tracking-wider">
            Subscribe to receive early access to new collections, heritage stories, and private events.
          </p>
          {subscribed ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans text-sm font-bold">
              Thank you for subscribing to our Inner Circle.
            </motion.div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col md:flex-row gap-4 items-center">
              <div className="w-full relative">
                <input 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-outline-variant focus:border-primary focus:ring-0 py-3 px-0 font-sans text-sm transition-all placeholder:text-outline/50" 
                  placeholder="Your Email Address" 
                  type="email"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full md:w-auto bg-primary text-white px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-widest whitespace-nowrap active:scale-95 transition-transform silk-shadow rounded"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-surface-container-highest border-t border-outline/10">
        <div className="flex flex-col items-center text-center py-12 px-6 max-w-7xl mx-auto">
          <div className="font-serif text-2xl text-primary uppercase tracking-[0.3em] mb-8">ELARA</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full mb-12">
            <div className="text-left space-y-2">
              <h5 className="font-sans text-xs font-bold text-primary uppercase mb-4 tracking-wider">Collections</h5>
              <a onClick={() => onNavigate('collection')} className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">New Arrivals</a>
              <a onClick={() => onNavigate('collection')} className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Best Sellers</a>
              <a onClick={() => onNavigate('collection')} className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Bridal Edit</a>
            </div>
            <div className="text-left space-y-2">
              <h5 className="font-sans text-xs font-bold text-primary uppercase mb-4 tracking-wider">Our Story</h5>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Craftsmanship</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Sustainability</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Boutiques</a>
            </div>
            <div className="text-left space-y-2">
              <h5 className="font-sans text-xs font-bold text-primary uppercase mb-4 tracking-wider">Customer Care</h5>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Shipping</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Returns</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Track Order</a>
            </div>
            <div className="text-left space-y-2">
              <h5 className="font-sans text-xs font-bold text-primary uppercase mb-4 tracking-wider">Social</h5>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Instagram</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Pinterest</a>
              <a className="block font-sans text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Facebook</a>
            </div>
          </div>
          <div className="w-full h-[1px] bg-outline/10 mb-6"></div>
          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-on-surface-variant opacity-80 uppercase tracking-widest">
            <p>© 2026 ELARA ETHNICS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
              <a className="hover:text-primary transition-colors">Privacy Policy</a>
              <a className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-surface/90 backdrop-blur-lg border-t border-outline/20 shadow-[0_-4px_20px_rgba(119,90,25,0.08)] flex justify-around items-center py-3.5 px-4 rounded-t-xl">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onNavigate('collection'); }}
          className="flex flex-col items-center justify-center text-primary bg-primary-container/10 rounded-full px-4 py-1.5"
        >
          <span className="material-symbols-outlined text-[22px]">storefront</span>
          <span className="font-sans text-[10px] font-semibold mt-1">SHOP</span>
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onNavigate('collection'); }}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">favorite</span>
          <span className="font-sans text-[10px] font-semibold mt-1">WISHLIST</span>
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">person</span>
          <span className="font-sans text-[10px] font-semibold mt-1">PROFILE</span>
        </a>
      </nav>
    </div>
  );
}
