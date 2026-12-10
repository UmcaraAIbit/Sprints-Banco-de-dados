import { useMemo, useState } from 'react';
import { ArrowRight, Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import { formatBRL, type CartItem, type Product, type ProductCategory } from '../types';
import { DishImage } from './DishImage';

interface CatalogViewProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (productId: string) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onProceedToCheckout: () => void;
}

type CategoryFilter = 'all' | ProductCategory;

export function CatalogView({
  products,
  cart,
  onAddToCart,
  onUpdateQuantity,
  onProceedToCheckout,
}: CatalogViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [products, searchQuery, selectedCategory]);

  const cartLines = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotalCents: product.priceCents * item.quantity,
        };
      })
      .filter((line): line is NonNullable<typeof line> => line !== null);
  }, [cart, products]);

  const totalItems = cartLines.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalCents = cartLines.reduce((sum, item) => sum + item.lineTotalCents, 0);

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: `Todos (${products.length})` },
    { id: 'bowls', label: 'Bowls & Pratos' },
    { id: 'pizzas-burgers', label: 'Pizzas & Burgers' },
    { id: 'desserts-drinks', label: 'Sobremesas & Bebidas' },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-page-margin py-gutter-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Catalog */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-on-surface text-balance">
                Cardápio de hoje
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">
                Pratos preparados na hora com entrega estimada de 25 a 40 minutos.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-on-surface-variant"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar prato..."
                aria-label="Buscar prato"
                className="w-full rounded border border-outline-variant bg-surface-container-lowest py-2 pl-10 pr-3.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Categorias"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span className="font-label text-label-md">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-3">
              <p className="font-body text-body-md text-on-surface-variant">
                Nenhum prato encontrado para sua busca.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 font-label text-label-md text-primary hover:bg-surface-container-low cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {filteredProducts.map((product) => {
                const inCartQty =
                  cart.find((c) => c.productId === product.id)?.quantity ?? 0;
                return (
                  <article
                    key={product.id}
                    className="h-full rounded-md border border-outline-variant bg-surface-container-lowest overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div>
                      <DishImage
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        title={product.name}
                        className="h-44 w-full object-cover"
                      />
                      <div className="p-4 flex flex-col gap-1.5">
                        <header className="flex items-start justify-between gap-2">
                          <h2 className="font-body text-title-md text-on-surface">
                            {product.name}
                          </h2>
                          <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                            {formatBRL(product.priceCents)}
                          </span>
                        </header>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <footer className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {product.prepMinutes} min
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product.id)}
                        className="inline-flex items-center gap-1.5 rounded bg-primary px-3.5 py-2 text-on-primary transition-colors duration-150 hover:bg-primary-container cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span className="font-label text-label-md">
                          {inCartQty > 0 ? `Adicionar (${inCartQty})` : 'Adicionar'}
                        </span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Right: Sticky Cart Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="font-headline text-title-lg text-on-surface">Seu carrinho</h2>
              </div>
              <span
                role="status"
                aria-label={`${totalItems} itens no carrinho`}
                className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-secondary px-2 text-on-secondary"
              >
                <span className="font-label text-label-md tabular-nums">{totalItems}</span>
              </span>
            </header>

            {cartLines.length === 0 ? (
              <div className="py-6 text-center flex flex-col gap-1">
                <p className="font-body text-body-md text-on-surface-variant">
                  Seu carrinho está vazio.
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Adicione pratos do cardápio ao lado para iniciar seu pedido.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-outline-variant">
                {cartLines.map((line) => (
                  <li
                    key={line.productId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-label text-label-lg text-on-surface truncate">
                        {line.product.name}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {formatBRL(line.product.priceCents)} un.
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(line.productId, -1)}
                        aria-label={`Remover uma unidade de ${line.product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-mono-md text-on-surface tabular-nums w-5 text-center">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(line.productId, 1)}
                        aria-label={`Adicionar uma unidade de ${line.product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="rounded bg-surface-container-low p-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-on-surface-variant">
                  Subtotal estimado
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  {formatBRL(subtotalCents)}
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                O valor final é recalculado e validado pelo servidor no envio.
              </p>
            </div>

            <button
              type="button"
              disabled={cartLines.length === 0}
              onClick={onProceedToCheckout}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-5 py-3 text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="font-label text-label-lg">Ir para o checkout</span>
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
