import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, Mail, Shield, User as UserIcon, Utensils } from 'lucide-react';
import { loginRequest, registerRequest } from '../api';
import { loginSchema, registerSchema } from '../schemas';
import type { User } from '../types';

interface LoginViewProps {
  onSuccess: (user: User) => void;
}

export function LoginView({ onSuccess }: LoginViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('mariana.costa@saborlocal.com.br');
  const [password, setPassword] = useState('SaborLocal123');
  const [keepActive, setKeepActive] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleQuickFill = (presetEmail: string) => {
    setMode('login');
    setEmail(presetEmail);
    setPassword('SaborLocal123');
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const parsed = loginSchema.safeParse({ email, password, keepActive });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? 'Verifique os dados informados.');
        return;
      }

      setSubmitting(true);
      try {
        const result = await loginRequest(parsed.data);
        onSuccess(result.user);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Falha ao autenticar.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const parsed = registerSchema.safeParse({ name, email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Verifique os dados informados.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await registerRequest(parsed.data);
      onSuccess(result.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha ao criar conta.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-gutter-lg py-gutter-xl bg-surface">
      <header className="mx-auto w-full max-w-5xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-primary text-on-primary">
            <Utensils className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <span className="font-headline text-title-lg text-on-surface">SaborLocal</span>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-surface-container-low px-3 py-1.5 border border-outline-variant">
          <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="font-label text-label-md text-on-surface-variant whitespace-nowrap">
            Sessão protegida
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-md my-auto py-gutter-xl">
        <section className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-lg text-on-surface text-balance">
              {mode === 'login' ? 'Entrar na sua conta' : 'Criar sua conta'}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {mode === 'login'
                ? 'Acesse para fazer pedidos ou gerenciar a fila da cozinha.'
                : 'Cadastre-se para montar seu carrinho e acompanhar seus pedidos.'}
            </p>
          </div>

          <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit} noValidate>
            {mode === 'register' && (
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Nome completo</span>
                <div className="relative flex items-center">
                  <UserIcon
                    className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-on-surface-variant"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome completo"
                    autoComplete="name"
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-3.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">E-mail</span>
              <div className="relative flex items-center">
                <Mail
                  className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-on-surface-variant"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@empresa.com.br"
                  inputMode="email"
                  autoComplete="email"
                  className="w-full rounded border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-3.5 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface">Senha</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Mínimo 8 caracteres
                </span>
              </div>
              <div className="relative flex items-center">
                <Lock
                  className="pointer-events-none absolute left-3 h-[18px] w-[18px] text-on-surface-variant"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="w-full rounded border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute right-3 text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {mode === 'login' && (
              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 text-body-sm text-on-surface-variant cursor-pointer">
                  <input
                    type="checkbox"
                    checked={keepActive}
                    onChange={(e) => setKeepActive(e.target.checked)}
                    className="h-4 w-4 rounded-sm border-outline-variant accent-primary"
                  />
                  <span className="font-body text-body-sm">Manter sessão ativa nesta aba</span>
                </label>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded border border-error/30 bg-error-container px-3.5 py-2.5 text-body-sm text-on-error-container"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded bg-primary px-5 py-2.5 text-on-primary transition-colors duration-150 hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 cursor-pointer"
            >
              <span className="font-label text-label-lg">
                {submitting
                  ? 'Autenticando...'
                  : mode === 'login'
                    ? 'Entrar na conta'
                    : 'Criar conta'}
              </span>
            </button>
          </form>

          {mode === 'login' && (
            <div className="rounded bg-surface-container-low p-3 border border-outline-variant flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface-variant">
                Perfis de acesso rápido
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickFill('mariana.costa@saborlocal.com.br')}
                  className={`rounded border px-2.5 py-1.5 text-left transition-colors duration-150 cursor-pointer ${
                    email === 'mariana.costa@saborlocal.com.br'
                      ? 'border-primary bg-surface-container-lowest text-primary'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <div className="font-label text-label-md truncate">Mariana Costa</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Cliente · USER</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickFill('rafael.mendes@saborlocal.com.br')}
                  className={`rounded border px-2.5 py-1.5 text-left transition-colors duration-150 cursor-pointer ${
                    email === 'rafael.mendes@saborlocal.com.br'
                      ? 'border-primary bg-surface-container-lowest text-primary'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <div className="font-label text-label-md truncate">Rafael Mendes</div>
                  <div className="font-body text-body-sm text-on-surface-variant">Cozinha · ADMIN</div>
                </button>
              </div>
            </div>
          )}

          <div className="border-t border-outline-variant pt-4 flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-variant">
              {mode === 'login' ? 'Ainda não tem cadastro?' : 'Já possui cadastro?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setMode((prev) => (prev === 'login' ? 'register' : 'login'));
                setError(null);
              }}
              className="font-label text-label-lg text-primary hover:underline cursor-pointer"
            >
              {mode === 'login' ? 'Criar conta' : 'Entrar na conta'}
            </button>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl flex flex-wrap items-center justify-between gap-2 text-on-surface-variant">
        <span className="font-body text-body-sm">
          SaborLocal Delivery · Autenticação via token em memória e cookie HttpOnly
        </span>
        <span className="font-mono text-mono-sm">v1.0.0</span>
      </footer>
    </div>
  );
}
