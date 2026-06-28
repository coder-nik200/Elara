export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  sku: string;
  category: string;
  fabric: string;
  occasion: string;
  color: string;
  image: string;
  hoverImage?: string;
  description: string;
  details?: string[];
  inStock: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  address: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    size?: string;
    image: string;
  }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  date: string;
  paymentMethod: string;
}

export interface Activity {
  id: string;
  type: string;
  message: string;
  time: string;
}

export interface AdminMetrics {
  totalRevenue: number;
  revenueChange: string;
  totalOrders: number;
  ordersChange: string;
  avgOrderValue: number;
  valueChange: string;
  traffic: string;
  trafficChange: string;
}
