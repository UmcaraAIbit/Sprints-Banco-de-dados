import type {
  AdminOrdersResponse,
  Order,
  OrderStatus,
  Product,
  User,
} from './types';

let inMemoryToken: string | null = null;

export function setInMemoryToken(token: string | null) {
  inMemoryToken = token;
}

export function getInMemoryToken(): string | null {
  return inMemoryToken;
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (inMemoryToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Erro inesperado ao comunicar com o servidor.');
  }
  return payload as T;
}

export async function fetchProducts(): Promise<Product[]> {
  const data = await apiFetch<{ products: Product[] }>('/api/products');
  return data.products;
}

export async function loginRequest(input: {
  email: string;
  password: string;
  keepActive: boolean;
}): Promise<{ user: User; token: string }> {
  const data = await apiFetch<{ user: User; token: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  setInMemoryToken(data.token);
  return data;
}

export async function registerRequest(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: User; token: string }> {
  const data = await apiFetch<{ user: User; token: string }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  setInMemoryToken(data.token);
  return data;
}

export async function fetchCurrentUser(): Promise<User | null> {
  try {
    const data = await apiFetch<{ user: User; token?: string }>('/api/auth/me');
    if (data.token) {
      setInMemoryToken(data.token);
    }
    return data.user;
  } catch {
    return null;
  }
}

export async function logoutRequest(): Promise<void> {
  await apiFetch<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  setInMemoryToken(null);
}

export async function fetchMyOrders(): Promise<Order[]> {
  const data = await apiFetch<{ orders: Order[] }>('/api/orders/mine');
  return data.orders;
}

export async function createOrderRequest(input: {
  address: string;
  notes: string;
  items: { productId: string; quantity: number }[];
}): Promise<Order> {
  const data = await apiFetch<{ order: Order }>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.order;
}

export async function fetchAdminOrders(params: {
  status: string;
  page: number;
  pageSize?: number;
}): Promise<AdminOrdersResponse> {
  const query = new URLSearchParams({
    status: params.status,
    page: String(params.page),
    pageSize: String(params.pageSize ?? 4),
  });
  return apiFetch<AdminOrdersResponse>(`/api/admin/orders?${query.toString()}`);
}

export async function updateAdminOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<{ order: Order; metrics: AdminOrdersResponse['metrics'] }> {
  return apiFetch<{ order: Order; metrics: AdminOrdersResponse['metrics'] }>(
    `/api/admin/orders/${encodeURIComponent(orderId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
}
