import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { createOrderRequest } from '../api';
import { createOrderSchema } from '../schemas';
import { formatBRL, type CartItem, type Order, type Product } from '../types';
import { DishImage } from './DishImage';

interface CheckoutViewProps {
  products: Product[];
  cart: CartItem[];
  onBackToCatalog: () => void;
  onOrderCreated: (order: Order) => void;
}

export function CheckoutView({
  products,
  cart,
  onBackToCatalog,
  onOrderCreated,
}: CheckoutViewProps) {
  const [address, setAddress] = useState('Rua das Flores, 240 - Apto 32, Pinheiros');
  const [notes, setNotes] = useState('Tocar interfone 32. Sem talheres descartáveis.');
  const [fieldErrors, setFieldErrors] = useState<{ address?: string; notes?: string; form?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const summaryLines = useMemo(() => {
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

  const subtotalCents = summaryLines.reduce((sum, item) => sum + item.lineTotalCents, 0);
  const maxPrep = summaryLines.reduce(
    (max, item) => Math.max(max, item.product.prepMinutes),
    20
  );
  const deliveryWindow = `${maxPrep + 5}–${maxPrep + 15} min`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const parsed = createOrderSchema.safeParse({
      address,
      notes,
      items: cart,
    });

    if (!parsed.success) {
      const nextErrors: { address?: string; notes?: string; form?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'address' && !nextErrors.address) {
          nextErrors.address = issue.message;
        } else if (key === 'notes' && !nextErrors.notes) {
          nextErrors.notes = issue.message;
        } else if (!nextErrors.form) {
          nextErrors.form = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const order = await createOrderRequest({
        address: parsed.data.address,
        notes: parsed.data.notes,
        items: parsed.data.items,
      });
      onOrderCreated(order);
    } catch (err) {
      setFieldErrors({
        form: err instanceof Error ? err.message : 'Erro ao enviar o pedido.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Task Flow Contextual Header */}
      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto max-w-5xl px-page-margin h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-on-surface cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="font-label text-label-lg">Voltar ao cardápio</span>
          </button>

          <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <Lock className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
            <span className="font-label text-label-md text-on-surface-variant">
              Envio validado com Zod
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-page-margin py-gutter-xl">
        <div className="mb-gutter-lg flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg text-on-surface">Confirmar pedido</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Revise os itens e informe o endereço para envio ao restaurante.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left: Delivery Form */}
          <section className="lg:col-span-7 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl">
            <form className="flex flex-col gap-gutter-lg" onSubmit={handleSubmit} noValidate>
              <h2 className="font-headline text-title-lg text-on-surface">Dados da entrega</h2>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Endereço completo
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Rua, número, complemento e bairro"
                  className={`w-full rounded border bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                    fieldErrors.address
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline-variant focus:border-primary focus:ring-primary'
                  }`}
                />
                {fieldErrors.address ? (
                  <span className="font-body text-body-sm text-error">{fieldErrors.address}</span>
                ) : (
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Mínimo de 5 caracteres
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Observações para a cozinha (opcional)
                </span>
                <textarea
                  rows={3}
                  maxLength={300}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: Tocar interfone 32, sem talheres descartáveis"
                  className={`w-full rounded border bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 ${
                    fieldErrors.notes
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-outline-variant focus:border-primary focus:ring-primary'
                  }`}
                />
                <div className="flex items-center justify-between">
                  {fieldErrors.notes ? (
                    <span className="font-body text-body-sm text-error">{fieldErrors.notes}</span>
                  ) : (
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Até 300 caracteres
                    </span>
                  )}
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {notes.length}/300
                  </span>
                </div>
              </label>

              <div className="rounded bg-surface-container-low p-4 flex items-start gap-3 border border-outline-variant">
                <ShieldCheck
                  className="h-5 w-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Apenas os IDs e quantidades dos produtos são enviados na requisição. Preços, taxas e disponibilidade são conferidos no servidor.
                </p>
              </div>

              {fieldErrors.form && (
                <div
                  role="alert"
                  className="rounded border border-error/30 bg-error-container px-3.5 py-2.5 text-body-sm text-on-error-container"
                >
                  {fieldErrors.form}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="inline-flex items-center justify-center rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-on-surface hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg">Alterar itens</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting || summaryLines.length === 0}
                  className="inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-2.5 text-on-primary transition-colors duration-150 hover:bg-primary-container disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-lg">
                    {submitting ? 'Enviando...' : 'Confirmar pedido'}
                  </span>
                </button>
              </div>
            </form>
          </section>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-on-surface border-b border-outline-variant pb-3">
              Resumo dos itens
            </h2>

            {summaryLines.length === 0 ? (
              <p className="font-body text-body-md text-on-surface-variant py-4">
                Nenhum item selecionado. Volte ao cardápio para escolher seus pratos.
              </p>
            ) : (
              <ul className="divide-y divide-outline-variant">
                {summaryLines.map((line) => (
                  <li
                    key={line.productId}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <DishImage
                        src={line.product.imageUrl}
                        alt={line.product.name}
                        title={line.product.name}
                        className="h-12 w-12 rounded object-cover shrink-0"
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-lg text-on-surface truncate">
                          {line.quantity}x {line.product.name}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {line.product.prepMinutes} min
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                      {formatBRL(line.lineTotalCents)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body text-body-md">Subtotal estimado</span>
                <span className="font-mono text-mono-md tabular-nums">
                  {formatBRL(subtotalCents)}
                </span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-body text-body-md">Previsão de entrega</span>
                <span className="font-body text-body-md tabular-nums">{deliveryWindow}</span>
              </div>
              <div className="flex items-center justify-between border-t border-outline-variant pt-3 text-on-surface">
                <span className="font-body text-title-md">Total estimado</span>
                <span className="font-mono text-headline-md tabular-nums">
                  {formatBRL(subtotalCents)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
