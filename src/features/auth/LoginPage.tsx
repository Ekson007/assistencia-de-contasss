import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { LogoMark } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthProvider';

const schema = z.object({
  email: z.string().min(1, 'Informe o e-mail.').email('E-mail inválido.'),
  password: z.string().min(1, 'Informe a senha.'),
});
type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (!supabase) return <Navigate to="/" replace />;
  if (session) return <Navigate to={from} replace />;

  const onSubmit = async (values: FormValues) => {
    setError(null);
    const { error: authError } = await supabase!.auth.signInWithPassword(values);
    if (authError) {
      setError(
        authError.message === 'Invalid login credentials'
          ? 'E-mail ou senha incorretos.'
          : 'Não foi possível entrar agora. Tente de novo.',
      );
      return;
    }
    navigate(from, { replace: true });
  };

  const field =
    'h-12 w-full rounded-2xl border border-border bg-card px-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none';

  return (
    <main className="flex min-h-dvh items-center justify-center px-6 pt-safe pb-safe">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full max-w-sm space-y-5">
        <div className="flex flex-col items-center gap-3 pb-2">
          <LogoMark className="h-16 w-16" />
          <h1 className="font-display text-2xl font-semibold tracking-tight">Assistência de Contas</h1>
          <p className="text-sm text-muted-foreground">Entre para ver suas contas.</p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            E-mail
          </label>
          <input id="email" type="email" autoComplete="email" inputMode="email" className={field} {...register('email')} />
          {errors.email && <p className="text-sm text-danger">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium">
            Senha
          </label>
          <input id="password" type="password" autoComplete="current-password" className={field} {...register('password')} />
          {errors.password && <p className="text-sm text-danger">{errors.password.message}</p>}
        </div>

        {error && (
          <p role="alert" className="rounded-2xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
    </main>
  );
}
