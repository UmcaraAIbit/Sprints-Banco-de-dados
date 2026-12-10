import { useCallback, useEffect, useState } from 'react';
import {
  fetchCurrentUser,
  fetchMyOrders,
  fetchProducts,
  logoutRequest,
} from './api';
import { AdminOrdersView } from './components/AdminOrdersView';
import { AppHeader, type ActiveRoute } from './components/AppHeader';
import { CatalogView } from './components/CatalogView';
import { CheckoutView } from './components/CheckoutView';
import { LoginView } from './components/LoginView';
import { MyOrdersView } from './components/MyOrdersView';
import type { CartItem, Order, Product, User } from './types';

const DEFAULT_CART: CartItem[] = [
  { productId: 'bowl-salmao', quantity: 1 },
  { productId: 'suco-verde', quantity: 2 },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [route, setRoute] = useState<ActiveRoute>('catalog');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [myOrders, setMyOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [justCreatedOrderCode, setJustCreatedOrderCode] = useState<string | null>(null);

  const loadMyOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const list = await fetchMyOrders();
      setMyOrders(list);
    } catch {
      // ignore transient error
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        const [catalogProducts, existingUser] = await Promise.all([
          fetchProducts(),
          fetchCurrentUser(),
        ]);
        if (!active) return;
        setProducts(catalogProducts);
        if (existingUser) {
          setUser(existingUser);
          setRoute(existingUser.role === 'ADMIN' ? 'admin' : 'catalog');
          if (existingUser.role === 'USER') {
            loadMyOrders();
          }
        }
      } finally {
        if (active) setBootstrapping(false);
      }
    }
    bootstrap();
    return () => {
      active = false;
    };
  }, [loadMyOrders]);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setJustCreatedOrderCode(null);
    if (loggedInUser.role === 'ADMIN') {
      setRoute('admin');
    } else {
      setRoute('catalog');
      loadMyOrders();
    }
  };

  const handleLogout = async () => {
    await logoutRequest().catch(() => undefined);
    setUser(null);
    setMyOrders([]);
    setJustCreatedOrderCode(null);
    setRoute('catalog');
  };

  const handleAddToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(20, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleOrderCreated = (order: Order) => {
    setMyOrders((prev) => [order, ...prev]);
    setCart([]);
    setJustCreatedOrderCode(order.code);
    setRoute('my-orders');
  };

  const handleNavigate = (nextRoute: ActiveRoute) => {
    setJustCreatedOrderCode(null);
    setRoute(nextRoute);
    if (nextRoute === 'my-orders') {
      loadMyOrders();
    }
  };

  if (bootstrapping) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface text-on-surface-variant font-body text-body-md">
        Carregando SaborLocal...
      </div>
    );
  }

  if (!user) {
    return <LoginView onSuccess={handleLoginSuccess} />;
  }

  if (user.role === 'ADMIN') {
    return (
      <div className="min-h-screen flex flex-col bg-surface">
        <AppHeader
          user={user}
          activeRoute="admin"
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <AdminOrdersView />
      </div>
    );
  }

  if (route === 'checkout') {
    return (
      <CheckoutView
        products={products}
        cart={cart}
        onBackToCatalog={() => setRoute('catalog')}
        onOrderCreated={handleOrderCreated}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <AppHeader
        user={user}
        activeRoute={route}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
      {route === 'my-orders' ? (
        <MyOrdersView
          orders={myOrders}
          loading={loadingOrders}
          justCreatedOrderCode={justCreatedOrderCode}
          onRefresh={loadMyOrders}
          onGoToCatalog={() => handleNavigate('catalog')}
        />
      ) : (
        <CatalogView
          products={products}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          onProceedToCheckout={() => setRoute('checkout')}
        />
      )}
    </div>
  );
}
