import React, { useState, useEffect } from 'react';
import { Product, Activity, Order, AdminMetrics } from '../types';

interface AdminPageProps {
  products: Product[];
  onNavigate: (screen: 'home' | 'collection' | 'checkout' | 'product-detail' | 'admin' | 'dashboard') => void;
  onUpdateProducts: () => void;
}

export default function AdminPage({ products, onNavigate, onUpdateProducts }: AdminPageProps) {
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<string>('');

  const fetchAdminData = async () => {
    try {
      const res = await fetch('/api/admin/metrics');
      if (res.ok) {
        const data = await res.json();
        setMetrics(data.metrics);
        setActivities(data.activities);
        setRecentOrders(data.recentOrders);
      }
    } catch (err) {
      console.error("Error loading admin data:", err);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [products]);

  const handlePriceUpdate = async (productId: string) => {
    const priceNum = parseFloat(editPrice);
    if (isNaN(priceNum) || priceNum <= 0) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: priceNum })
      });
      if (res.ok) {
        setEditingProductId(null);
        setEditPrice('');
        onUpdateProducts(); // Refresh products in parent App state
        fetchAdminData(); // Refresh activities & metrics
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="admin-screen" className="bg-background text-on-surface min-h-screen pt-20">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline/20 h-20 shadow-sm shadow-primary/5 flex justify-between items-center px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('home')}
            className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity active:scale-95"
          >
            admin_panel_settings
          </button>
          <span className="font-sans text-xs tracking-widest text-on-surface-variant uppercase font-semibold">Admin Center</span>
        </div>
        {/* Exact target: //h1[text()='ELARA'] */}
        <h1 
          onClick={() => onNavigate('home')} 
          className="font-serif text-2xl tracking-widest text-primary uppercase text-center absolute left-1/2 -translate-x-1/2 cursor-pointer select-none active:scale-95 transition-transform font-bold"
        >
          ELARA
        </h1>
        <div className="flex items-center gap-6">
          {/* Target Element: //span[text()='SHOP']/parent::a */}
          <a 
            href="#"
            onClick={(e) => { e.preventDefault(); onNavigate('collection'); }}
            className="flex items-center gap-1.5 text-primary text-xs font-semibold tracking-widest hover:opacity-85"
          >
            <span className="material-symbols-outlined text-[20px]">storefront</span>
            <span>SHOP</span>
          </a>
        </div>
      </header>

      <main className="pb-32 px-6 max-w-7xl mx-auto pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Title Header */}
        <div className="lg:col-span-12 flex justify-between items-center">
          <div>
            <h2 className="font-serif text-3xl">Control Center</h2>
            <p className="font-sans text-xs text-on-surface-variant mt-1">Live overview of Elara Boutique performance</p>
          </div>
          <button 
            onClick={fetchAdminData}
            className="flex items-center gap-1 bg-surface-container-low hover:bg-surface-container border border-outline/10 text-primary px-4 py-2 rounded-lg font-sans text-xs font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span>Refresh</span>
          </button>
        </div>

        {/* 4 Cards for Metrics */}
        <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
            <p className="font-sans text-[10px] text-outline uppercase tracking-wider font-bold">Revenue</p>
            <h3 className="font-serif text-2xl text-on-surface mt-2">${metrics?.totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2}) || "124,592.00"}</h3>
            <span className="inline-block mt-2 text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold font-sans">
              {metrics?.revenueChange || "+12%"} MoM
            </span>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
            <p className="font-sans text-[10px] text-outline uppercase tracking-wider font-bold">Total Orders</p>
            <h3 className="font-serif text-2xl text-on-surface mt-2">{metrics?.totalOrders || "1,284"}</h3>
            <span className="inline-block mt-2 text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold font-sans">
              {metrics?.ordersChange || "+8%"} MoM
            </span>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
            <p className="font-sans text-[10px] text-outline uppercase tracking-wider font-bold">Avg Order Value</p>
            <h3 className="font-serif text-2xl text-on-surface mt-2">${metrics?.avgOrderValue || "97.03"}</h3>
            <span className="inline-block mt-2 text-[10px] bg-tertiary/10 text-tertiary px-2 py-0.5 rounded-full font-bold font-sans">
              {metrics?.valueChange || "-2%"} MoM
            </span>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
            <p className="font-sans text-[10px] text-outline uppercase tracking-wider font-bold">Traffic</p>
            <h3 className="font-serif text-2xl text-on-surface mt-2">{metrics?.traffic || "42.8k"}</h3>
            <span className="inline-block mt-2 text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold font-sans">
              {metrics?.trafficChange || "+24%"} MoM
            </span>
          </div>
        </div>

        {/* Sales Performance Mini-Chart (Custom SVG design) */}
        <div className="lg:col-span-8 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif text-lg text-on-surface">Revenue Performance</h3>
            <div className="flex items-center gap-4 text-[10px] font-sans font-bold text-outline">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-primary rounded-full"></span>Current Month</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-outline/40 rounded-full"></span>Previous Month</span>
            </div>
          </div>
          <div className="h-64 flex items-end gap-2 pb-2 relative border-b border-l border-outline/10">
            {/* Elegant luxury visual chart */}
            {[45, 62, 58, 80, 75, 95, 110, 90, 105, 124].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div 
                  className="w-full bg-primary/20 group-hover:bg-primary/35 transition-colors rounded-t"
                  style={{ height: `${val * 1.5}px` }}
                ></div>
                <div 
                  className="w-2/3 bg-primary rounded-t -mt-[1.5px]"
                  style={{ height: `${val * 1.3}px` }}
                ></div>
                <span className="text-[8px] text-outline font-sans mt-2">M{i+1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log (Interactive dynamic panel) */}
        <div className="lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow space-y-4">
          <h3 className="font-serif text-lg text-on-surface">Activity Log</h3>
          <div className="space-y-4 max-h-[256px] overflow-y-auto no-scrollbar">
            {activities.length === 0 ? (
              <p className="text-xs text-outline italic">No activity logs yet.</p>
            ) : (
              activities.map((act) => {
                let badgeColor = "bg-primary/10 text-primary";
                if (act.type === "PRICE") badgeColor = "bg-tertiary/10 text-tertiary";
                if (act.type === "ORDER") badgeColor = "bg-secondary/10 text-secondary";
                return (
                  <div key={act.id} className="flex gap-3 text-xs items-start border-b border-outline/5 pb-3">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold font-sans ${badgeColor}`}>{act.type}</span>
                    <div className="flex-1">
                      <p className="text-on-surface-variant font-medium leading-normal">{act.message}</p>
                      <p className="text-[10px] text-outline mt-1 font-sans font-bold">{act.time}</p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Product Inventory / Price Management */}
        <div className="lg:col-span-12 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
          <h3 className="font-serif text-lg text-on-surface mb-6">Price & Inventory Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-outline/10 text-outline uppercase font-bold text-[10px] tracking-wider">
                  <th className="pb-3">Product</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Fabric</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/5">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-background/40 transition-colors">
                    <td className="py-4 font-serif text-sm font-medium">{p.name}</td>
                    <td className="py-4 text-on-surface-variant">{p.category}</td>
                    <td className="py-4 text-on-surface-variant">{p.fabric}</td>
                    <td className="py-4">
                      {editingProductId === p.id ? (
                        <div className="flex items-center gap-1.5">
                          <span className="text-primary font-bold">$</span>
                          <input 
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="w-16 p-1 border border-primary rounded text-xs focus:ring-0 text-on-surface"
                            type="number"
                            placeholder={p.price.toString()}
                            autoFocus
                          />
                        </div>
                      ) : (
                        <span className="font-bold text-primary">${p.price.toFixed(2)}</span>
                      )}
                    </td>
                    <td className="py-4 text-right">
                      {editingProductId === p.id ? (
                        <div className="flex justify-end gap-1.5">
                          <button 
                            onClick={() => handlePriceUpdate(p.id)}
                            className="bg-secondary text-white px-2.5 py-1 rounded text-[10px] font-bold"
                          >
                            Save
                          </button>
                          <button 
                            onClick={() => { setEditingProductId(null); setEditPrice(''); }}
                            className="bg-outline-variant text-on-surface px-2.5 py-1 rounded text-[10px]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => { setEditingProductId(p.id); setEditPrice(p.price.toString()); }}
                          className="text-primary hover:underline font-bold"
                        >
                          Change Price
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders List */}
        <div className="lg:col-span-12 bg-surface-container-lowest p-6 rounded-xl border border-outline/10 silk-shadow">
          <h3 className="font-serif text-lg text-on-surface mb-6">Recent Customer Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-outline/10 text-outline uppercase font-bold text-[10px] tracking-wider">
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline/5">
                {recentOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-background/40 transition-colors">
                    <td className="py-4 font-bold text-primary">{ord.id}</td>
                    <td className="py-4">
                      <p className="font-bold">{ord.customerName}</p>
                      <p className="text-[10px] text-outline">{ord.customerEmail}</p>
                    </td>
                    <td className="py-4 text-on-surface-variant">
                      {new Date(ord.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 font-bold">${ord.total.toFixed(2)}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${ord.status === 'DELIVERED' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                        {ord.status === 'PENDING' ? 'IN TRANSIT' : ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
