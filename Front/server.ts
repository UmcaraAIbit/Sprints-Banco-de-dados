import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  ORDER_TRANSITIONS,
  type AdminOrdersMetrics,
  type Order,
  type OrderItem,
  type OrderStatus,
  type Product,
  type User,
} from './src/types.ts';
import {
  createOrderSchema,
  loginSchema,
  registerSchema,
  updateOrderStatusSchema,
} from './src/schemas.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredUser extends User {
  passwordHash: string;
}

interface AuthenticatedRequest extends Request {
  authUser?: User;
  authToken?: string;
}

const SESSION_COOKIE = 'saborlocal_sid';

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(`saborlocal:${password}`).digest('hex');
}

const USERS: StoredUser[] = [
  {
    id: 'usr_mariana',
    name: 'Mariana Costa',
    email: 'mariana.costa@saborlocal.com.br',
    role: 'USER',
    passwordHash: hashPassword('SaborLocal123'),
  },
  {
    id: 'usr_rafael',
    name: 'Rafael Mendes',
    email: 'rafael.mendes@saborlocal.com.br',
    role: 'ADMIN',
    passwordHash: hashPassword('SaborLocal123'),
  },
  {
    id: 'usr_lucas',
    name: 'Lucas Ferreira',
    email: 'lucas.ferreira@saborlocal.com.br',
    role: 'USER',
    passwordHash: hashPassword('SaborLocal123'),
  },
];

const PRODUCTS: Product[] = [
  {
    id: 'bowl-salmao',
    name: 'Bowl Salmão Grelhado',
    description: 'Arroz gohan, salmão selado, abacate, edamame e gergelim tostado.',
    priceCents: 4890,
    prepMinutes: 25,
    category: 'bowls',
    imageUrl: '/src/assets/images/dish_salmon_bowl_1796654447276.jpg',
    imageAlt: 'Bowl Salmão Grelhado com arroz gohan e abacate',
  },
  {
    id: 'pizza-margherita',
    name: 'Pizza Margherita',
    description: 'Massa de fermentação natural 48h, tomate San Marzano e mozzarella fresca.',
    priceCents: 5600,
    prepMinutes: 35,
    category: 'pizzas-burgers',
    imageUrl: '/src/assets/images/dish_margherita_pizza_1796654447784.jpg',
    imageAlt: 'Pizza Margherita Artesanal com manjericão fresco',
  },
  {
    id: 'duplo-smash',
    name: 'Duplo Smash Brioche',
    description: 'Dois blends bovinos 90g, cheddar maturado e cebola caramelizada.',
    priceCents: 3950,
    prepMinutes: 25,
    category: 'pizzas-burgers',
    imageUrl: '/src/assets/images/dish_smash_burger_1796654447178.jpg',
    imageAlt: 'Duplo Smash Burger com queijo cheddar e pão brioche',
  },
  {
    id: 'risoto-funghi',
    name: 'Risoto de Funghi',
    description: 'Arroz arbóreo, mix de cogumelos salteados, tomilho e grana padano.',
    priceCents: 5200,
    prepMinutes: 30,
    category: 'bowls',
    imageUrl: '/src/assets/images/dish_risotto_funghi_1796654447176.jpg',
    imageAlt: 'Risoto de Cogumelos Frescos com parmesão',
  },
  {
    id: 'tiramisu-classico',
    name: 'Tiramisù Clássico',
    description: 'Creme de mascarpone, biscoito embebido em espresso e cacau 70%.',
    priceCents: 2600,
    prepMinutes: 15,
    category: 'desserts-drinks',
    imageUrl: '/src/assets/images/dish_tiramisu_1796654447971.jpg',
    imageAlt: 'Tiramisù Clássico polvilhado com cacau',
  },
  {
    id: 'suco-verde',
    name: 'Suco Verde 300ml',
    description: 'Maçã verde, couve, limão siciliano, gengibre e hortelã fresca.',
    priceCents: 1450,
    prepMinutes: 10,
    category: 'desserts-drinks',
    imageUrl: '/src/assets/images/dish_green_juice_1796654447791.jpg',
    imageAlt: 'Suco Verde Prensado em garrafa de vidro',
  },
];

const SHORT_NAME_BY_ID: Record<string, string> = {
  'bowl-salmao': 'Bowl Salmão',
  'pizza-margherita': 'Pizza Margherita',
  'duplo-smash': 'Duplo Smash Brioche',
  'risoto-funghi': 'Risoto de Funghi',
  'tiramisu-classico': 'Tiramisù',
  'suco-verde': 'Suco Verde',
};

function makeOrderItem(productId: string, quantity: number): OrderItem {
  const product = PRODUCTS.find((item) => item.id === productId)!;
  return {
    productId: product.id,
    name: product.name,
    shortName: SHORT_NAME_BY_ID[product.id] ?? product.name,
    unitPriceCents: product.priceCents,
    quantity,
    prepMinutes: product.prepMinutes,
    imageUrl: product.imageUrl,
  };
}

let nextOrderNumber = 8422;

const ORDERS: Order[] = [
  {
    id: 'ord_8421',
    code: '#ORD-8421',
    userId: 'usr_mariana',
    customerName: 'Mariana Costa',
    customerEmail: 'mariana.costa@saborlocal.com.br',
    address: 'Rua das Flores, 240 - Apto 32',
    notes: 'Tocar interfone 32. Sem talheres descartáveis.',
    items: [makeOrderItem('bowl-salmao', 1), makeOrderItem('suco-verde', 2)],
    totalCents: 7790,
    status: 'PENDING',
    timeLabel: '12:42',
    createdAt: '2026-12-07T12:42:00.000Z',
  },
  {
    id: 'ord_8420',
    code: '#ORD-8420',
    userId: 'usr_lucas',
    customerName: 'Lucas Ferreira',
    customerEmail: 'lucas.ferreira@saborlocal.com.br',
    address: 'Av. Paulista, 1100 - Conj. 84',
    notes: '',
    items: [makeOrderItem('pizza-margherita', 1), makeOrderItem('tiramisu-classico', 1)],
    totalCents: 8200,
    status: 'PREPARING',
    timeLabel: '12:31',
    createdAt: '2026-12-07T12:31:00.000Z',
  },
  {
    id: 'ord_8419',
    code: '#ORD-8419',
    userId: 'usr_camila',
    customerName: 'Camila Nogueira',
    customerEmail: 'camila.nogueira@exemplo.com.br',
    address: 'Rua Augusta, 1520 - Apto 12',
    notes: 'Maionese à parte.',
    items: [makeOrderItem('duplo-smash', 2)],
    totalCents: 7900,
    status: 'DELIVERED',
    timeLabel: '12:18',
    createdAt: '2026-12-07T12:18:00.000Z',
  },
  {
    id: 'ord_8418',
    code: '#ORD-8418',
    userId: 'usr_pedro',
    customerName: 'Pedro Almeida',
    customerEmail: 'pedro.almeida@exemplo.com.br',
    address: 'Alameda Santos, 450 - Casa 2',
    notes: '',
    items: [makeOrderItem('risoto-funghi', 1)],
    totalCents: 5200,
    status: 'CANCELLED',
    timeLabel: '12:04',
    createdAt: '2026-12-07T12:04:00.000Z',
  },
  {
    id: 'ord_8417',
    code: '#ORD-8417',
    userId: 'usr_bruno',
    customerName: 'Bruno Carvalho',
    customerEmail: 'bruno.carvalho@exemplo.com.br',
    address: 'Rua Mourato Coelho, 710 - Apto 45',
    notes: 'Portaria recebe encomendas.',
    items: [makeOrderItem('bowl-salmao', 2)],
    totalCents: 9780,
    status: 'OUT_FOR_DELIVERY',
    timeLabel: '11:55',
    createdAt: '2026-12-07T11:55:00.000Z',
  },
  {
    id: 'ord_8416',
    code: '#ORD-8416',
    userId: 'usr_mariana',
    customerName: 'Mariana Costa',
    customerEmail: 'mariana.costa@saborlocal.com.br',
    address: 'Rua das Flores, 240 - Apto 32',
    notes: '',
    items: [makeOrderItem('risoto-funghi', 1), makeOrderItem('tiramisu-classico', 1)],
    totalCents: 7800,
    status: 'DELIVERED',
    timeLabel: '11:40',
    createdAt: '2026-12-07T11:40:00.000Z',
  },
  {
    id: 'ord_8415',
    code: '#ORD-8415',
    userId: 'usr_fernanda',
    customerName: 'Fernanda Ribeiro',
    customerEmail: 'fernanda.ribeiro@exemplo.com.br',
    address: 'Rua Oscar Freire, 890 - Apto 91',
    notes: '',
    items: [makeOrderItem('pizza-margherita', 1), makeOrderItem('suco-verde', 2)],
    totalCents: 8500,
    status: 'CONFIRMED',
    timeLabel: '11:28',
    createdAt: '2026-12-07T11:28:00.000Z',
  },
  {
    id: 'ord_8414',
    code: '#ORD-8414',
    userId: 'usr_thiago',
    customerName: 'Thiago Martins',
    customerEmail: 'thiago.martins@exemplo.com.br',
    address: 'Rua dos Pinheiros, 512 - Sala 4',
    notes: '',
    items: [makeOrderItem('duplo-smash', 1), makeOrderItem('suco-verde', 1)],
    totalCents: 5400,
    status: 'PREPARING',
    timeLabel: '11:19',
    createdAt: '2026-12-07T11:19:00.000Z',
  },
  {
    id: 'ord_8413',
    code: '#ORD-8413',
    userId: 'usr_juliana',
    customerName: 'Juliana Azevedo',
    customerEmail: 'juliana.azevedo@exemplo.com.br',
    address: 'Alameda Lorena, 1340 - Apto 73',
    notes: '',
    items: [makeOrderItem('bowl-salmao', 1)],
    totalCents: 4890,
    status: 'OUT_FOR_DELIVERY',
    timeLabel: '11:08',
    createdAt: '2026-12-07T11:08:00.000Z',
  },
  {
    id: 'ord_8412',
    code: '#ORD-8412',
    userId: 'usr_diego',
    customerName: 'Diego Santana',
    customerEmail: 'diego.santana@exemplo.com.br',
    address: 'Rua Bela Cintra, 640 - Apto 21',
    notes: '',
    items: [makeOrderItem('pizza-margherita', 2)],
    totalCents: 11200,
    status: 'PENDING',
    timeLabel: '10:54',
    createdAt: '2026-12-07T10:54:00.000Z',
  },
  {
    id: 'ord_8411',
    code: '#ORD-8411',
    userId: 'usr_beatriz',
    customerName: 'Beatriz Lima',
    customerEmail: 'beatriz.lima@exemplo.com.br',
    address: 'Rua Artur de Azevedo, 320 - Casa',
    notes: '',
    items: [makeOrderItem('tiramisu-classico', 2), makeOrderItem('suco-verde', 1)],
    totalCents: 6650,
    status: 'DELIVERED',
    timeLabel: '10:36',
    createdAt: '2026-12-07T10:36:00.000Z',
  },
  {
    id: 'ord_8410',
    code: '#ORD-8410',
    userId: 'usr_gustavo',
    customerName: 'Gustavo Prado',
    customerEmail: 'gustavo.prado@exemplo.com.br',
    address: 'Av. Rebouças, 1890 - Conj. 12',
    notes: '',
    items: [makeOrderItem('duplo-smash', 1), makeOrderItem('tiramisu-classico', 1)],
    totalCents: 6550,
    status: 'DELIVERED',
    timeLabel: '10:15',
    createdAt: '2026-12-07T10:15:00.000Z',
  },
];

// Active in-memory sessions mapped by opaque token
const SESSIONS = new Map<string, string>();

function toPublicUser(user: StoredUser): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      cookies[key] = decodeURIComponent(val);
    }
  }
  return cookies;
}

function createSession(res: Response, user: StoredUser, persistCookie: boolean): string {
  const token = crypto.randomBytes(24).toString('hex');
  SESSIONS.set(token, user.id);

  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    ...(persistCookie ? { maxAge: 1000 * 60 * 60 * 24 * 7 } : {}),
  });

  return token;
}

function resolveAuth(req: Request): { user?: User; token?: string } {
  const authHeader = req.headers.authorization;
  let token: string | undefined;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  }

  if (!token) {
    const cookies = parseCookies(req.headers.cookie);
    token = cookies[SESSION_COOKIE];
  }

  if (!token) return {};
  const userId = SESSIONS.get(token);
  if (!userId) return {};
  const storedUser = USERS.find((u) => u.id === userId);
  if (!storedUser) return {};
  return { user: toPublicUser(storedUser), token };
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const { user, token } = resolveAuth(req);
  if (!user) {
    res.status(401).json({ error: 'Sessão expirada ou não autenticada.' });
    return;
  }
  req.authUser = user;
  req.authToken = token;
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.authUser || req.authUser.role !== 'ADMIN') {
    res.status(403).json({ error: 'Acesso restrito a administradores da cozinha.' });
    return;
  }
  next();
}

function computeMetrics(): AdminOrdersMetrics {
  return {
    pending: ORDERS.filter((o) => o.status === 'PENDING').length,
    preparing: ORDERS.filter((o) => o.status === 'PREPARING' || o.status === 'CONFIRMED').length,
    outForDelivery: ORDERS.filter((o) => o.status === 'OUT_FOR_DELIVERY').length,
    deliveredToday: ORDERS.filter((o) => o.status === 'DELIVERED').length,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/products', (_req: Request, res: Response) => {
    res.json({ products: PRODUCTS });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dados de login inválidos.',
      });
      return;
    }

    const emailNormalized = parsed.data.email.toLowerCase();
    const user = USERS.find((u) => u.email.toLowerCase() === emailNormalized);

    if (!user || user.passwordHash !== hashPassword(parsed.data.password)) {
      res.status(401).json({ error: 'E-mail ou senha inválidos.' });
      return;
    }

    const token = createSession(res, user, parsed.data.keepActive);
    res.json({ user: toPublicUser(user), token });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dados de cadastro inválidos.',
      });
      return;
    }

    const emailNormalized = parsed.data.email.toLowerCase();
    if (USERS.some((u) => u.email.toLowerCase() === emailNormalized)) {
      res.status(409).json({ error: 'Já existe uma conta cadastrada com este e-mail.' });
      return;
    }

    const newUser: StoredUser = {
      id: `usr_${crypto.randomUUID().slice(0, 8)}`,
      name: parsed.data.name,
      email: emailNormalized,
      role: 'USER',
      passwordHash: hashPassword(parsed.data.password),
    };
    USERS.push(newUser);

    const token = createSession(res, newUser, true);
    res.status(201).json({ user: toPublicUser(newUser), token });
  });

  app.get('/api/auth/me', (req: Request, res: Response) => {
    const { user, token } = resolveAuth(req);
    if (!user) {
      res.status(401).json({ error: 'Não autenticado.' });
      return;
    }
    res.json({ user, token });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const { token } = resolveAuth(req);
    if (token) {
      SESSIONS.delete(token);
    }
    res.clearCookie(SESSION_COOKIE, { path: '/' });
    res.json({ ok: true });
  });

  app.get('/api/orders/mine', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const user = req.authUser!;
    const mine = ORDERS.filter((o) => o.userId === user.id || o.customerEmail === user.email);
    res.json({ orders: mine });
  });

  app.post('/api/orders', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message ?? 'Dados do pedido inválidos.',
        issues: parsed.error.issues,
      });
      return;
    }

    const resolvedItems: OrderItem[] = [];
    for (const item of parsed.data.items) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) {
        res.status(400).json({
          error: `Produto não encontrado no cardápio: ${item.productId}`,
        });
        return;
      }
      resolvedItems.push({
        productId: product.id,
        name: product.name,
        shortName: SHORT_NAME_BY_ID[product.id] ?? product.name,
        unitPriceCents: product.priceCents,
        quantity: item.quantity,
        prepMinutes: product.prepMinutes,
        imageUrl: product.imageUrl,
      });
    }

    // Server-authoritative total calculation
    const totalCents = resolvedItems.reduce(
      (sum, item) => sum + item.unitPriceCents * item.quantity,
      0
    );

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const num = nextOrderNumber++;
    const user = req.authUser!;

    const newOrder: Order = {
      id: `ord_${num}`,
      code: `#ORD-${num}`,
      userId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      address: parsed.data.address,
      notes: parsed.data.notes,
      items: resolvedItems,
      totalCents,
      status: 'PENDING',
      timeLabel: `${hh}:${mm}`,
      createdAt: now.toISOString(),
    };

    ORDERS.unshift(newOrder);
    res.status(201).json({ order: newOrder });
  });

  app.get(
    '/api/admin/orders',
    requireAuth,
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const statusFilter = typeof req.query.status === 'string' ? req.query.status : 'ALL';
      const pageParam = Number(req.query.page ?? 1);
      const pageSizeParam = Number(req.query.pageSize ?? 4);
      const pageSize = Number.isFinite(pageSizeParam) && pageSizeParam > 0 ? Math.min(pageSizeParam, 20) : 4;

      const filtered =
        statusFilter === 'ALL'
          ? ORDERS
          : ORDERS.filter((order) => order.status === statusFilter);

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      const page = Number.isFinite(pageParam)
        ? Math.min(Math.max(1, Math.floor(pageParam)), totalPages)
        : 1;
      const start = (page - 1) * pageSize;
      const paginated = filtered.slice(start, start + pageSize);

      res.json({
        orders: paginated,
        total,
        page,
        pageSize,
        totalPages,
        metrics: computeMetrics(),
      });
    }
  );

  app.patch(
    '/api/admin/orders/:id/status',
    requireAuth,
    requireAdmin,
    (req: AuthenticatedRequest, res: Response) => {
      const parsed = updateOrderStatusSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Status de destino inválido.' });
        return;
      }

      const order = ORDERS.find((o) => o.id === req.params.id);
      if (!order) {
        res.status(404).json({ error: 'Pedido não encontrado.' });
        return;
      }

      const allowedNext = ORDER_TRANSITIONS[order.status as OrderStatus];
      if (!allowedNext.includes(parsed.data.status)) {
        res.status(400).json({
          error: `Transição inválida de ${order.status} para ${parsed.data.status}.`,
        });
        return;
      }

      order.status = parsed.data.status;
      res.json({ order, metrics: computeMetrics() });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`SaborLocal server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
