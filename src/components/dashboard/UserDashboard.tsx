'use client';

import { useState } from 'react';
import type { Session } from 'next-auth';
import { useAccount } from 'wagmi';
import Image from 'next/image';

interface UserDashboardProps {
  user: Session['user'];
}

export function UserDashboard({ user }: UserDashboardProps) {
  const { address, isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedWallet, setSavedWallet] = useState<string | null>(user.walletAddress ?? null);

  const handleSyncWallet = async () => {
    if (!address) return;
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/user/wallet', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress: address }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'No se pudo actualizar la wallet.');
      } else {
        setSavedWallet(data.walletAddress || address);
        setMessage('Wallet sincronizada correctamente con tu cuenta.');
      }
    } catch {
      setError('Error inesperado al sincronizar la wallet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center px-4 pt-[72px]">
      <div className="max-w-2xl w-full">
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-white mb-6">User Dashboard</h1>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-white">Profile</h2>
              <div className="flex items-center gap-3">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || 'User avatar'}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#0066FF] to-[#00D4FF] flex items-center justify-center text-white text-sm font-semibold">
                    {user.name?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="text-white text-sm font-medium">{user.name || 'Sin nombre'}</p>
                  <p className="text-[#B0B0B0] text-xs">{user.email}</p>
                </div>
              </div>
              <p className="text-xs text-[#666666]">
                ID de usuario: <span className="font-mono break-all text-[#B0B0B0]">{user.id}</span>
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-white">Wallet</h2>
              <div className="text-xs space-y-1">
                <p className="text-[#B0B0B0]">
                  <span className="font-semibold text-white">Wallet guardada en cuenta: </span>
                  {savedWallet ? (
                    <span className="font-mono break-all">{savedWallet}</span>
                  ) : (
                    <span className="text-[#666666]">Ninguna</span>
                  )}
                </p>
                <p className="text-[#B0B0B0]">
                  <span className="font-semibold text-white">Wallet conectada ahora: </span>
                  {isConnected && address ? (
                    <span className="font-mono break-all">{address}</span>
                  ) : (
                    <span className="text-[#666666]">No hay wallet conectada</span>
                  )}
                </p>
              </div>

              <button
                type="button"
                disabled={!isConnected || !address || loading}
                onClick={handleSyncWallet}
                className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold text-white transition-colors"
              >
                {loading ? 'Sincronizando...' : 'Sincronizar wallet conectada'}
              </button>

              <p className="text-[11px] text-[#666666]">
                Conecta tu wallet con el botón de RainbowKit en el header y luego sincronízala aquí para
                asociarla de forma persistente a tu cuenta.
              </p>
            </section>
          </div>

          {(message || error) && (
            <div className="mt-6 text-xs">
              {message && <p className="text-green-400">{message}</p>}
              {error && <p className="text-red-400">{error}</p>}
            </div>
          )}

          <div className="mt-6 text-right">
            <a
              href="/"
              className="text-xs text-[#0066FF] hover:text-[#0052CC] font-medium transition-colors"
            >
              ← Volver al home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

