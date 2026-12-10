import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchAdminOrders, updateAdminOrderStatus } from '../api';
import {
  ORDER_STATUS_LABELS,
  ORDER_TRANSITIONS,
  ORDER_TRANSITION_ACTION_LABELS,
  formatBRL,
  type AdminOrdersMetrics,
  type Order,
  type OrderStatus,
} from '../types';
import { StatusBadge } from './StatusBadge';

export function AdminOrdersView() {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [page, setPage] = useState<number>(1);
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [metrics, setMetrics] = useState<AdminOrdersMetrics>({
    pending: 0,
    preparing: 0,
    outForDelivery: 0,
    deliveredToday: 0,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async (filter: string, targetPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminOrders({
        status: filter,
        page: targetPage,
        pageSize: 4,
      });
      setOrders(data.orders);
      setTotal(data.total);
      setPage(data.page);
      setTotalPages(data.totalPages);
      setMetrics(data.metrics);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar pedidos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders(statusFilter, page);
  }, [statusFilter, page, loadOrders]);

  const handleFilterChange = (nextFilter: string) => {
    setStatusFilter(nextFilter);
    setPage(1);
  };

  const handleStatusTransition = async (orderId: string, nextStatus: OrderStatus) => {
    setUpdatingId(orderId);
    setError(null);
    try {
      await updateAdminOrderStatus(orderId, nextStatus);
      await loadOrders(statusFilter, page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao atualizar status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface">Gestão de pedidos</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Atualize o status conforme o avanço da cozinha. Apenas transições válidas são exibidas.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            aria-label="Filtrar por status"
            value={statusFilter}
            onChange={(e) => handleFilterChange(e.target.value)}
            className="rounded border border-outline-variant bg-surface-container-lowest py-2 pl-3 pr-8 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
          >
            <option value="ALL">Todos os status</option>
            <option value="PENDING">{ORDER_STATUS_LABELS.PENDING}</option>
            <option value="CONFIRMED">{ORDER_STATUS_LABELS.CONFIRMED}</option>
            <option value="PREPARING">{ORDER_STATUS_LABELS.PREPARING}</option>
            <option value="OUT_FOR_DELIVERY">{ORDER_STATUS_LABELS.OUT_FOR_DELIVERY}</option>
            <option value="DELIVERED">{ORDER_STATUS_LABELS.DELIVERED}</option>
            <option value="CANCELLED">{ORDER_STATUS_LABELS.CANCELLED}</option>
          </select>
        </div>
      </div>

      {/* Summary Metrics */}
      <section
        className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md"
        aria-label="Resumo operacional"
      >
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-4 flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-variant">Pendentes</span>
          <span className="font-mono text-headline-lg text-on-surface tabular-nums">
            {metrics.pending}
          </span>
        </div>
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-4 flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-variant">Em preparo</span>
          <span className="font-mono text-headline-lg text-on-surface tabular-nums">
            {metrics.preparing}
          </span>
        </div>
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-4 flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-variant">Em rota</span>
          <span className="font-mono text-headline-lg text-on-surface tabular-nums">
            {metrics.outForDelivery}
          </span>
        </div>
        <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-4 flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface-variant">
            Entregues hoje
          </span>
          <span className="font-mono text-headline-lg text-on-surface tabular-nums">
            {metrics.deliveredToday}
          </span>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded border border-error/30 bg-error-container px-4 py-3 text-body-sm text-on-error-container"
        >
          {error}
        </div>
      )}

      {/* Paginated Orders Table */}
      <div className="w-full overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-outline-variant bg-surface-container-low">
              <tr>
                <th scope="col" className="px-4 py-3 text-on-surface-variant whitespace-nowrap">
                  <span className="font-label text-label-md">Pedido</span>
                </th>
                <th scope="col" className="px-4 py-3 text-on-surface-variant whitespace-nowrap">
                  <span className="font-label text-label-md">Cliente e endereço</span>
                </th>
                <th scope="col" className="px-4 py-3 text-on-surface-variant whitespace-nowrap">
                  <span className="font-label text-label-md">Itens</span>
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 text-on-surface-variant text-right whitespace-nowrap"
                >
                  <span className="font-label text-label-md">Total</span>
                </th>
                <th scope="col" className="px-4 py-3 text-on-surface-variant whitespace-nowrap">
                  <span className="font-label text-label-md">Status atual</span>
                </th>
                <th scope="col" className="px-4 py-3 text-on-surface-variant whitespace-nowrap">
                  <span className="font-label text-label-md">Atualizar status</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {loading && orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-body-md text-on-surface-variant">
                    Carregando pedidos...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-body-md text-on-surface-variant">
                    Nenhum pedido encontrado com este filtro.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const allowedNext = ORDER_TRANSITIONS[order.status];
                  const itemsSummary = order.items
                    .map((item) => `${item.quantity}x ${item.shortName}`)
                    .join(', ');

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-surface-container-low transition-colors duration-150"
                    >
                      <td className="px-4 py-3.5 align-top whitespace-nowrap">
                        <span className="font-mono text-mono-md text-on-surface tabular-nums">
                          {order.code}
                        </span>
                        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {order.timeLabel}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span className="font-label text-label-lg text-on-surface">
                          {order.customerName}
                        </span>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {order.address}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span className="font-body text-body-md text-on-surface">
                          {itemsSummary}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                        <span className="font-mono text-mono-md text-on-surface tabular-nums">
                          {formatBRL(order.totalCents)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 align-top whitespace-nowrap">
                        <StatusBadge status={order.status} />
                      </td>

                      <td className="px-4 py-3.5 align-top whitespace-nowrap">
                        {allowedNext.length > 0 ? (
                          <select
                            aria-label={`Atualizar status do pedido ${order.code}`}
                            value=""
                            disabled={updatingId === order.id}
                            onChange={(e) => {
                              const next = e.target.value as OrderStatus;
                              if (next) {
                                handleStatusTransition(order.id, next);
                              }
                            }}
                            className="rounded border border-outline-variant bg-surface-container-lowest py-1.5 pl-3 pr-8 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50 cursor-pointer"
                          >
                            <option value="" disabled>
                              {updatingId === order.id
                                ? 'Atualizando...'
                                : 'Selecionar ação...'}
                            </option>
                            {allowedNext.map((nextStatus) => (
                              <option key={nextStatus} value={nextStatus}>
                                {ORDER_TRANSITION_ACTION_LABELS[nextStatus]}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="font-body text-body-sm text-on-surface-variant">
                            {order.status === 'DELIVERED'
                              ? 'Fluxo concluído'
                              : 'Fluxo encerrado'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="border-t border-outline-variant bg-surface-container-low px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Mostrando {orders.length} de {total} pedidos · Página {page} de {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-on-surface hover:bg-surface-container disabled:text-on-surface-variant disabled:bg-surface-container disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="font-label text-label-md">Anterior</span>
            </button>
            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-on-surface hover:bg-surface-container disabled:text-on-surface-variant disabled:bg-surface-container disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-md">Próxima</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
