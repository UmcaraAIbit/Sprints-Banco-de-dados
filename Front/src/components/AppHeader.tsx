import { LogOut, ShieldCheck, User as UserIcon, Utensils } from 'lucide-react';
import type { User } from '../types';

export type ActiveRoute = 'catalog' | 'my-orders' | 'checkout' | 'admin';

interface AppHeaderProps {
  user: User;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onLogout: () => void;
}

export function AppHeader({ user, activeRoute, onNavigate, onLogout }: AppHeaderProps) {
  const isAdmin = user.role === 'ADMIN';

  return (
    <header className="sticky top-0 z-20 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto max-w-7xl px-page-margin h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => onNavigate(isAdmin ? 'admin' : 'catalog')}
            className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded bg-primary text-on-primary">
              <Utensils className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <span className="font-headline text-title-lg text-on-surface">SaborLocal</span>
          </button>

          <nav
            aria-label={isAdmin ? 'Navegação administrativa' : 'Navegação principal'}
            className="flex items-center gap-6"
          >
            {isAdmin ? (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="font-label text-label-lg text-primary border-b-2 border-primary py-5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Painel de pedidos
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('catalog')}
                  className={`font-label text-label-lg py-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    activeRoute === 'catalog'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                  }`}
                >
                  Cardápio
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('my-orders')}
                  className={`font-label text-label-lg py-5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    activeRoute === 'my-orders'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-b-2 border-transparent'
                  }`}
                >
                  Meus pedidos
                </button>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          {isAdmin ? (
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-secondary-container px-3 py-1.5 border border-outline-variant">
              <ShieldCheck className="h-4 w-4 text-on-secondary-container" aria-hidden="true" />
              <span className="font-label text-label-md text-on-secondary-container whitespace-nowrap">
                {user.name} · ADMIN
              </span>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-surface-container-low px-3 py-1.5 border border-outline-variant">
              <UserIcon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="font-label text-label-md text-on-surface whitespace-nowrap">
                {user.name}
              </span>
              <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap">
                · USER
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-lowest px-3 py-1.5 text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low hover:text-on-surface cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span className="font-label text-label-md">Sair</span>
          </button>
        </div>
      </div>
    </header>
  );
}
