export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  stock: number;
  featured: boolean;
  brand?: string;
  rating?: number;
  reviews?: number;
  createdAt: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
  product?: Product;
}

export interface Cart {
  _id: string;
  userId: string;
  items: CartItem[];
}

export interface Order {
  _id: string;
  userId: string;
  items: { productId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  createdAt: Date;
}
