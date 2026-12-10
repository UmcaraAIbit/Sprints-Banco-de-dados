import { CheckCircle2, Clock, RefreshCw } from 'lucide-react';
import { formatBRL, type Order } from '../types';
import { StatusBadge } from './StatusBadge';

interface MyOrdersViewProps {
  orders: Order[];
  loading: boolean;
  justCreatedOrderCode: string | null;
  onRefresh: () => void;
  onGoToCatalog: () => void;
}

export function MyOrdersView({
  orders,
  loading,
  justCreatedOrderCode,
  onRefresh,
  onGoToCatalog,
}: MyOrdersViewProps) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface">Meus pedidos</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Acompanhe em tempo real o andamento dos seus pedidos enviados à cozinha.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-lowest px-3.5 py-2 font-label text-label-md text-on-surface hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Atualizar</span>
          </button>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="inline-flex items-center gap-1.5 rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:bg-primary-container cursor-pointer whitespace-nowrap"
          >
            <span>Novo pedido</span>
          </button>
        </div>
      </div>

      {justCreatedOrderCode && (
        <div
          role="status"
          className="rounded-md border border-success/30 bg-success-container px-4 py-3.5 flex items-center gap-3 text-on-success-container"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="flex flex-col">
            <span className="font-label text-label-lg">
              Pedido {justCreatedOrderCode} enviado com sucesso
            </span>
            <span className="font-body text-body-sm">
              Recebemos seu pedido e validamos os valores no servidor. Ele já está na fila da cozinha.
            </span>
          </div>
        </div>
      )}

      {loading && orders.length === 0 ? (
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center">
          <p className="font-body text-body-md text-on-surface-variant">Carregando seus pedidos...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-3">
          <p className="font-body text-body-md text-on-surface-variant">
            Você ainda não realizou nenhum pedido.
          </p>
          <button
            type="button"
            onClick={onGoToCatalog}
            className="rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary hover:bg-primary-container cursor-pointer"
          >
            Explorar cardápio
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-md">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-4"
            >
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    {order.code}
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-body-sm text-on-surface-variant tabular-nums">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {order.timeLabel}
                  </span>
                </div>
                <StatusBadge status={order.status} />
              </header>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-7 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Itens do pedido
                  </span>
                  <ul className="flex flex-col gap-1">
                    {order.items.map((item) => (
                      <li
                        key={`${order.id}-${item.productId}`}
                        className="flex items-center justify-between text-body-md text-on-surface"
                      >
                        <span>
                          {item.quantity}x {item.name}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                          {formatBRL(item.unitPriceCents * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 md:border-l md:border-outline-variant md:pl-4 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Entrega
                  </span>
                  <p className="font-body text-body-md text-on-surface">{order.address}</p>
                  {order.notes && (
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Obs.: {order.notes}
                    </p>
                  )}
                  <div className="mt-2 pt-2 border-t border-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-md text-on-surface-variant">Total</span>
                    <span className="font-mono text-title-md text-on-surface tabular-nums">
                      {formatBRL(order.totalCents)}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
