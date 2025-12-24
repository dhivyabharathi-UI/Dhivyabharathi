
export type Role = 'BUYER' | 'SELLER' | 'ADMIN';
export type PaymentStatus = 'IDLE' | 'PROCESSING' | 'SUCCESS' | 'FAILED';
export type OnlineGateway = 'RAZORPAY' | 'STRIPE' | 'PAYTM';
export type PaymentMode = 'ONLINE' | 'COD' | 'EMI';
export type OrderStatus = 'PENDING' | 'SHIPPED' | 'DELIVERED';

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  pincode: string;
  city: string;
  state: string;
  addressLine: string;
  isDefault?: boolean;
  type: 'HOME' | 'WORK' | 'OTHER';
}

export interface Product {
  id: string;
  name: string;
  category: 'Lord Dolls' | 'Ceramic Plates' | 'Ceramic Tumblers' | 'Ceramic Dolls';
  price: number;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  finish: 'Matte' | 'Glossy' | 'Satin';
  sellerId: string;
  isVerified?: boolean;
  isPublic: boolean;
  specs: {
    height?: string;
    weight?: string;
    microwaveSafe?: boolean;
    material: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  items: number;
  status: OrderStatus;
  trackingId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  wishlist: string[];
  orders: Order[];
  addresses: Address[];
}
