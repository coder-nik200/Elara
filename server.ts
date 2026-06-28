import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

interface Activity {
  id: string;
  type: string;
  message: string;
  time: string;
}

const _filename = typeof __filename !== 'undefined'
  ? __filename
  : (typeof import.meta !== 'undefined' && import.meta['url'] ? fileURLToPath(import.meta['url']) : '');
const _dirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(_filename);

const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = path.join(process.cwd(), 'data.json');

// Initial Seed Data
const initialProducts = [
  {
    id: "prod-1",
    name: "Emerald Silk Suite",
    price: 340.00,
    sku: "EL-EMR-2024",
    category: "Salwar Suits",
    fabric: "Pure Silk",
    occasion: "Festive",
    color: "Emerald Green",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRqxupGdF394W1JwDHk67xo6eP8cN9JM8BTIE5oBU1uCTR_Sf1jOeqT-ISuqHugzx_6BhmNZ1WmpBX7p04vUGl2A5A_z5pOVoggzRTzZeBzAkiNqRKpqQPvs-XWKG1_hatN31b9p3e5Bm1aT5zfU432r7ZCX3NgmmIwbZ60rgiZlLRWU6i1Hut0OKC7DwY_TcAnHDVNaN03Wb5RcsdB_Rdbsn9-MmWk113ZtQrtD8_bVf0VDIEBwo",
    description: "Full shot of a model wearing a luxurious deep emerald green silk kurti set with gold leaf hand-prints. Designed to catch soft directional light, creating elegant folds in the fabric.",
    inStock: true,
    isNewArrival: true
  },
  {
    id: "prod-2",
    name: "Chikan Pearl Set",
    price: 290.00,
    sku: "EL-CHK-2024",
    category: "Salwar Suits",
    fabric: "Cotton Muse",
    occasion: "Festive",
    color: "Pearl White",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9BhM3LxipCS4OOvXjcgFFjW3vE_fmtLi_4MoZf-B9OtVPvXIHKNTdy9l4IQVSHD-uxOjelLUcgLyS8_e90nzeN-qfPPcOcs8Tfc614O94RQnTqDYukjNezoBOoSPPvC_cI05XC1mD6v6MIGm9AjB4akkFwesssA7NFOteVsr7hEOqrZwoz8x5OPHJmT_bZigbRe--ubFrA1edDL9c5HXpGyhdufL_zNE8dkjfWTqCTVCdoEkIH3U",
    description: "High-fashion pure white cotton Chikankari anarkali suit with delicate silver sequin work. Extremely lightweight, breathable, and designed for refined elegance.",
    inStock: true,
    isNewArrival: true
  },
  {
    id: "prod-3",
    name: "Royal Velvet Kaftan",
    price: 450.00,
    sku: "EL-VLV-2024",
    category: "Kaftans",
    fabric: "Velvet Gold",
    occasion: "Festive",
    color: "Royal Blue",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMnmqYyx4AKxr8CryV2gGdOKWXTE5KTx50cqyI6EG8PV_k7clsYC5pJUezPTq0tsb9zPFkNjJF_2nnUveCgZ94K_cviUp6psWM4O0vJEcvWrek5PoqMbVnaX4qpnaszL1Z3XKK8XxJjs8C5Wx6x2Iax5RiT7MdiHqs3jBDqGX2PNvBC7wAGVe_TpX8t99RpAOAlctTWXGVhZSy_s8NUxwIRbNhYXBZxJB_2Zy-EDtpjl9T2nJK5Fo",
    description: "A striking royal blue velvet kaftan with heavy gold zardozi embroidery on the neckline and cuffs. A masterpiece representing opulence and traditional luxury.",
    inStock: true,
    isNewArrival: true
  },
  {
    id: "prod-4",
    name: "Floral Organza Drap",
    price: 315.00,
    sku: "EL-ORG-2024",
    category: "Sarees",
    fabric: "Organza",
    occasion: "Festive",
    color: "Peach",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_3aqtK7KpWUteoLOEXM4yADeI_scT8JwdbZL6isSz2UMu0O2TRpNkTlWrRK86oolKfXdK2KQQeC1m9KtGogP7UFSp8bMur7pcDu5wtE0VJ_9Jr6qXXbM8eyWg8Pj4o9t4YOLeeSfizw3X-i8HQacmsNfzp0WNl0vweX8sfXYYNzcWOj1dZSbCWirg35NCo_-VtfeOvraBjTkiYDmLzsRWnwD0xZGyARCXJF7krueDy-5tiCghsJ4",
    description: "Portrait of a model in a peach organza sari with hand-painted floral motifs and a delicate gota-patti border. Soft, feminine, and airy.",
    inStock: true,
    isNewArrival: true
  },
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
    description: "A luxury emerald green pure silk salwar suit with gold zardosi embroidery. Every stitch is crafted by master artisans from Lucknow, ensuring a unique heritage masterpiece.",
    details: [
      "Top: Pure Mulberry Silk (2.5 meters)",
      "Bottom: Soft Santoon (2.0 meters)",
      "Inner: Included (Fine Crepe)",
      "Dry Clean Only. Store with muslin cloth for long-term care."
    ],
    inStock: true,
    isNewArrival: false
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
    inStock: true,
    isNewArrival: false
  },
  {
    id: "prod-7",
    name: "Zari Emerald Saree",
    price: 290.00,
    sku: "EL-ZRI-2024",
    category: "Sarees",
    fabric: "Pure Silk",
    occasion: "Bridal",
    color: "Forest Green",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASQbG3hjB0ngyNBtmmP4fT8xmlh5i1kMOvyNw1PuieSb-aNUgQe6vWLtt4ifT5K3PIGHAXEuvqqGmHMqFm426t1BD_fF828PZpiib3EWbp9aowC9b9y6a9kaLGoUenEeX_QqbPupRljyfTdDNg8zFUxGdALK0T_eK3pwkF0RSeTul0bjXP7tV2ZYIQ-2gGquFTt1_u16zOYsV4ovORneUtcBs4amMykhqL4D-L6lLXpD2-l5zvbcM",
    description: "A luxury hand-woven silk saree in deep forest green, draped elegantly with intricate gold Banarasi Zari patterns.",
    inStock: true,
    isNewArrival: false
  },
  {
    id: "prod-8",
    name: "Linen Tunic",
    price: 105.00,
    sku: "EL-LIN-2024",
    category: "Tunics",
    fabric: "Cotton Muse",
    occasion: "Casual",
    color: "Pearl White",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPHCZmSj_Zf8IsMje52B-ScurQ6UXJ7FQbExnI9WGR6A26MRV4pG9z69Ffgf08BL0iXJ4f1gDolDDN-R4bgJ3jYxwC0cKyofurvC3kt1Yf2zjUHhJHEz-VIpv-ozNEmoOKIQBuFoOtNVVwLWSOu82XwOIMNVtVOaROxfimQjQ2VDWNnZScIAcNnh8AkveUKJPeTsppiW8yHvRyYHRVxtsYx6feunuoXQDhZ771bHJmxUnRXDxTWaI",
    description: "Close-up of a tailored ivory linen tunic with delicate gold embroidery along the mandarin collar and cuffs.",
    inStock: true,
    isNewArrival: false
  },
  {
    id: "prod-9",
    name: "Filigree Hoops",
    price: 50.00,
    sku: "EL-FLG-2024",
    category: "Accessories",
    fabric: "Gold Plated",
    occasion: "Festive",
    color: "Gold",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKLF2E-RFW16iBvMOW9WCdXjgNnI9gsuZdm37eJTmtNBvPZNp2ymzGbIiyHCMAb76XEeMvOORY1TVY8Acw2ujIKpcgow3VAsaVfSSPMHf_dgZZRLIiO_FWLLkFByD5mjz_PxUHxpsmSX_Nb3rZStKDe4dmxqOJExi7laVxaTDHwD8UICuXvK6yd8rfFGHhC54OnmYaNbqGkXpiNQn_HJGFDRzdruSVf2riWiDAFJGv38i1x6p29CU",
    description: "A pair of handcrafted gold plated earrings with intricate filigree work and small pearl drops.",
    inStock: true,
    isNewArrival: false
  },
  {
    id: "prod-10",
    name: "Silk Stole",
    price: 42.00,
    sku: "EL-STL-2024",
    category: "Accessories",
    fabric: "Pure Silk",
    occasion: "Festive",
    color: "Teal Gold",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-V-BVn8u3UyBukRU43IOeQiTWxnMw3F2hDCWj_tVJp4uv5nbeyKEx95WtnRvX0wgCiS_xX9zn-YCfrGLdmZ6wwRoybrCEQrn9eo7nAsccknT5VA_Xvnx0ZVK7Ys7U8eLqxvhFT3qoKXngj-B4geBpF7ihIPMjw5lhWBZ4612WFhcSf2LDIAH62aFOsv0CAn7nJdszvm-944OjHuaC6wS89LwYf8sp2E-WBBpl_0l66yCSufEKrm8",
    description: "A luxury silk scarf with a vibrant hand-painted floral pattern in shades of gold, maroon, and teal.",
    inStock: true,
    isNewArrival: false
  }
];

const initialOrders = [
  {
    id: "ELA-88291",
    customerName: "Alexandria Varma",
    customerEmail: "codesnippet17@gmail.com",
    customerPhone: "+1 (555) 839-2819",
    address: "42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050",
    items: [
      {
        productId: "prod-7",
        name: "Zari Emerald Saree",
        price: 290.00,
        quantity: 1,
        size: "Stitched (S)",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAa-KdN2N3Ia9hsXxI17cb83uHZSxNe7TY2wL6BlPP8pRL3FV8s9WTNsoYxEqcpqpiozSMK4qxIxuw7FiajkkQtST1NGABGAvIkDy-HHSihh1o3dZ3tvUzh90Xg2oWUpqOCGWniZEmHxs7peYLzP0yj1qzATbXqz8ay6X1tY2HewPFAde7EF5C7R7sRpVtR6x7-rk8lIUWmKd3QUTbiaYYzPsUuj-nf5b6eLKuqFUhWIW3WPh6OIaM"
      }
    ],
    subtotal: 1240.00,
    discount: 0,
    tax: 0,
    total: 1240.00,
    status: "PENDING", // Acts as "In Transit" visually
    date: "2026-06-25T14:30:00Z",
    paymentMethod: "Credit / Debit Card"
  },
  {
    id: "ELA-87420",
    customerName: "Alexandria Varma",
    customerEmail: "codesnippet17@gmail.com",
    address: "42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050",
    items: [
      {
        productId: "prod-10",
        name: "Obsidian Pashmina Wrap",
        price: 580.00,
        quantity: 1,
        size: "One Size",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAChJvnkpPaUnMgsrwyxGS8M90ACAoXN0aQo_o3G1RrPy4d5KvZW4FcT2p1CS7_NiZOQqa70p-AnocAB07BdVbhcOmhe_mSNJ0z_Bk9T9T_bwH_aJjGarTekc_iaHhb_mpqhDbtvS6ObRW7So0oozsBwFQNwNcrFkxc3GYgtO_xoUeHa_-DR8YW3N3xvQqboFv-WKpc8G16eCMIb_DgkZqxr1pn-54Qz-hlN86Pckhx2dUX3qU77l8"
      }
    ],
    subtotal: 580.00,
    discount: 0,
    tax: 0,
    total: 580.00,
    status: "DELIVERED",
    date: "2026-06-12T11:15:00Z",
    paymentMethod: "Credit / Debit Card"
  }
];

const initialActivities = [
  {
    id: "act-1",
    type: "STOCK",
    message: "Admin added 50 units to Silk Saree Collection.",
    time: "2 mins ago"
  },
  {
    id: "act-2",
    type: "PROMO",
    message: "'DIWALI24' coupon code was enabled.",
    time: "45 mins ago"
  },
  {
    id: "act-3",
    type: "PRICE",
    message: "Tussar Silk Kurta price updated to $145.",
    time: "3 hours ago"
  },
  {
    id: "act-4",
    type: "USER",
    message: "Suspicious activity detected on ID #4421.",
    time: "5 hours ago"
  }
];

const initialMetrics = {
  totalRevenue: 124592.00,
  revenueChange: "+12%",
  totalOrders: 1284,
  ordersChange: "+8%",
  avgOrderValue: 97.03,
  valueChange: "-2%",
  traffic: "42.8k",
  trafficChange: "+24%"
};

// Database state
let db = {
  products: initialProducts,
  orders: initialOrders,
  activities: initialActivities,
  metrics: initialMetrics,
  subscribers: [] as string[]
};

// Load existing data if file exists
if (fs.existsSync(DATA_FILE)) {
  try {
    const content = fs.readFileSync(DATA_FILE, 'utf-8');
    db = JSON.parse(content);
  } catch (err) {
    console.error("Error reading data file, using seed:", err);
  }
} else {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

const saveDb = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
  } catch (err) {
    console.error("Error saving to data file:", err);
  }
};

// REST API Endpoints
app.get('/api/products', (req, res) => {
  res.json(db.products);
});

app.get('/api/products/:id', (req, res) => {
  const prod = db.products.find(p => p.id === req.params.id);
  if (prod) res.json(prod);
  else res.status(404).json({ error: "Product not found" });
});

// Update product price or details (Admin action)
app.patch('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...req.body };
    
    // Log activity
    const activity: Activity = {
      id: `act-${Date.now()}`,
      type: "PRICE",
      message: `Product ${db.products[index].name} updated: ${JSON.stringify(req.body)}`,
      time: "Just now"
    };
    db.activities.unshift(activity);
    
    saveDb();
    res.json(db.products[index]);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

app.get('/api/orders', (req, res) => {
  res.json(db.orders);
});

app.post('/api/orders', (req, res) => {
  const { customerName, customerEmail, customerPhone, address, items, subtotal, discount, tax, total, paymentMethod } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "No items in cart" });
  }

  const newOrder = {
    id: `ELA-${Math.floor(10000 + Math.random() * 90000)}`,
    customerName: customerName || "Ananya Sharma",
    customerEmail: customerEmail || "codesnippet17@gmail.com",
    customerPhone: customerPhone || "+91 98765 43210",
    address: address || "42, Emerald Heights, Linking Road, Bandra West, Mumbai, 400050",
    items,
    subtotal: subtotal || 0,
    discount: discount || 0,
    tax: tax || 0,
    total: total || 0,
    status: 'PENDING' as const,
    date: new Date().toISOString(),
    paymentMethod: paymentMethod || "Credit / Debit Card"
  };

  db.orders.unshift(newOrder);

  // Update metrics
  db.metrics.totalRevenue += newOrder.total;
  db.metrics.totalOrders += 1;
  db.metrics.avgOrderValue = Number((db.metrics.totalRevenue / db.metrics.totalOrders).toFixed(2));

  // Log activity
  const activity: Activity = {
    id: `act-${Date.now()}`,
    type: "ORDER",
    message: `New order ${newOrder.id} placed by ${newOrder.customerName} for ₹${newOrder.total}.`,
    time: "Just now"
  };
  db.activities.unshift(activity);

  saveDb();
  res.status(211).json(newOrder);
});

app.get('/api/admin/metrics', (req, res) => {
  res.json({
    metrics: db.metrics,
    activities: db.activities.slice(0, 8),
    recentOrders: db.orders.slice(0, 5)
  });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: "Invalid email" });
  }
  if (!db.subscribers.includes(email)) {
    db.subscribers.push(email);
    
    // Log activity
    const activity: Activity = {
      id: `act-${Date.now()}`,
      type: "USER",
      message: `New subscriber registered: ${email}`,
      time: "Just now"
    };
    db.activities.unshift(activity);
    saveDb();
  }
  res.json({ success: true, message: "Subscribed successfully" });
});

// Configure Vite integration for development mode or static folder for production
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

bootstrapServer();
