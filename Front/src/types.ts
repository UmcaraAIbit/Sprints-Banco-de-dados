export type UserRole = 'USER' | 'ADMIN';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export type ProductCategory = 'bowls' | 'pizzas-burgers' | 'desserts-drinks';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  prepMinutes: number;
  category: ProductCategory;
  imageUrl: string;
  imageAlt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  shortName: string;
  unitPriceCents: number;
  quantity: number;
  prepMinutes: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  code: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  address: string;
  notes: string;
  items: OrderItem[];
  totalCents: number;
  status: OrderStatus;
  timeLabel: string;
  createdAt: string;
}

export interface AdminOrdersMetrics {
  pending: number;
  preparing: number;
  outForDelivery: number;
  deliveredToday: number;
}

export interface AdminOrdersResponse {
  orders: Order[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  metrics: AdminOrdersMetrics;
}

export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['OUT_FOR_DELIVERY', 'CANCELLED'],
  OUT_FOR_DELIVERY: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Pendente',
  CONFIRMED: 'Confirmado',
  PREPARING: 'Em preparo',
  OUT_FOR_DELIVERY: 'Saiu para entrega',
  DELIVERED: 'Entregue',
  CANCELLED: 'Cancelado',
};

export const ORDER_TRANSITION_ACTION_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Marcar como pendente',
  CONFIRMED: 'Confirmar pedido',
  PREPARING: 'Iniciar preparo',
  OUT_FOR_DELIVERY: 'Enviar para entrega',
  DELIVERED: 'Marcar como entregue',
  CANCELLED: 'Cancelar pedido',
};

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
