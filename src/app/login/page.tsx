'use client';

import { useState, FormEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

function LoginContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const router = useRouter();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const handleCredentialsLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormError(null);
    setFormSuccess(null);

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
      callbackUrl: '/',
    });

    setLoading(false);

    if (result?.error) {
      setFormError('Credenciales inválidas. Revisa tu email y contraseña.');
      return;
    }

    router.push('/');
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || 'No se pudo crear la cuenta.');
      } else {
        setFormSuccess('Cuenta creada correctamente. Ahora puedes iniciar sesión.');
        setMode('login');
      }
    } catch (err) {
      setFormError('Error inesperado durante el registro.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#0066FF] to-[#00D4FF] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to Token Market</h1>
          <p className="text-[#B0B0B0]">Sign in to access your account and connect your wallet</p>
        </div>

        {(error || formError || formSuccess) && (
          <div className="mb-6 p-4 rounded-lg border">
            {error && (
              <p className="text-red-400 text-sm">
                {error === 'OAuthSignin' && 'Error connecting to OAuth provider'}
                {error === 'OAuthCallback' && 'Error during OAuth callback'}
                {error === 'OAuthCreateAccount' && 'Could not create account'}
                {error === 'EmailCreateAccount' && 'Could not create account'}
                {error === 'Callback' && 'Error during callback'}
                {error === 'Default' && 'An error occurred. Please try again.'}
              </p>
            )}
            {formError && <p className="text-red-400 text-sm">{formError}</p>}
            {formSuccess && <p className="text-green-400 text-sm">{formSuccess}</p>}
          </div>
        )}

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl p-8">
          <div className="space-y-3">
            <button
              onClick={() => signIn('google', { callbackUrl: '/' })}
              className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[#1A1A1A]" />
              <span className="text-xs text-[#666666] uppercase tracking-wide">or</span>
              <div className="h-px flex-1 bg-[#1A1A1A]" />
            </div>

            <div className="w-full flex justify-center">
              <ConnectButton showBalance={false} chainStatus="icon" />
            </div>
          </div>

          <div className="mt-4 flex rounded-lg overflow-hidden border border-[#1A1A1A]">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                mode === 'login' ? 'bg-[#111111] text-white' : 'bg-transparent text-[#888888]'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                mode === 'register' ? 'bg-[#111111] text-white' : 'bg-transparent text-[#888888]'
              }`}
            >
              Register
            </button>
          </div>

          <form
            className="mt-4 space-y-4"
            onSubmit={mode === 'login' ? handleCredentialsLogin : handleRegister}
          >
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#B0B0B0] mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#1A1A1A] text-sm text-white outline-none focus:border-[#0066FF]"
                  placeholder="Your name"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#B0B0B0] mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#1A1A1A] text-sm text-white outline-none focus:border-[#0066FF]"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#B0B0B0] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#050505] border border-[#1A1A1A] text-sm text-white outline-none focus:border-[#0066FF]"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 px-4 py-2.5 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold text-white transition-colors"
            >
              {loading
                ? 'Processing...'
                : mode === 'login'
                ? 'Login with email'
                : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-[#666666]">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </div>
        </div>

        <div className="mt-6 text-center">
          <a href="/" className="text-[#0066FF] hover:text-[#0052CC] text-sm font-medium transition-colors">
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#000000] flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-[#1A1A1A] border-t-[#0066FF] animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
