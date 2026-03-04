'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Wallet, RefreshCw, CheckCircle, XCircle, Copy, ExternalLink } from 'lucide-react';

export interface WalletPageProps {
  savedWallet: string | null;
}

export function WalletPageContent({ savedWallet }: WalletPageProps) {
  const { address, isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [syncedWallet, setSyncedWallet] = useState<string | null>(savedWallet);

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
        setSyncedWallet(data.walletAddress || address);
        setMessage('Wallet sincronizada correctamente con tu cuenta.');
      }
    } catch {
      setError('Error inesperado al sincronizar la wallet.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const explorerUrl = address ? `https://etherscan.io/address/${address}` : '';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Wallet</h1>
        <p className="text-[#B0B0B0] text-sm mt-1">Gestiona tu wallet asociada</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#1A1A1A]">
              <Wallet size={24} className="text-[#0066FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Wallet Conectada</h2>
              <p className="text-[#666666] text-sm">Estado actual de conexión</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A]">
              <span className="text-[#B0B0B0] text-sm">Estado</span>
              <div className="flex items-center gap-2">
                {isConnected ? (
                  <>
                    <CheckCircle size={16} className="text-green-500" />
                    <span className="text-green-400 text-sm">Conectada</span>
                  </>
                ) : (
                  <>
                    <XCircle size={16} className="text-red-500" />
                    <span className="text-red-400 text-sm">No conectada</span>
                  </>
                )}
              </div>
            </div>

            {isConnected && address && (
              <div className="p-3 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A]">
                <span className="text-[#B0B0B0] text-sm block mb-2">Dirección</span>
                <div className="flex items-center gap-2">
                  <code className="text-white text-sm font-mono break-all flex-1">{address}</code>
                  <button
                    onClick={() => copyToClipboard(address)}
                    className="p-1.5 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-white transition-colors"
                    title="Copiar"
                  >
                    <Copy size={16} />
                  </button>
                  <a
                    href={explorerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-white transition-colors"
                    title="Ver en Explorer"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#1A1A1A]">
              <RefreshCw size={24} className="text-[#0066FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Sincronizar Wallet</h2>
              <p className="text-[#666666] text-sm">Asocia tu wallet a tu cuenta</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A]">
              <span className="text-[#B0B0B0] text-sm block mb-2">Wallet guardada en cuenta</span>
              {syncedWallet ? (
                <div className="flex items-center gap-2">
                  <code className="text-white text-sm font-mono break-all flex-1">{syncedWallet}</code>
                  <button
                    onClick={() => copyToClipboard(syncedWallet)}
                    className="p-1.5 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-white transition-colors"
                    title="Copiar"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              ) : (
                <span className="text-[#666666] text-sm">Ninguna wallet asociada</span>
              )}
            </div>

            <button
              type="button"
              disabled={!isConnected || !address || loading}
              onClick={handleSyncWallet}
              className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold text-white transition-colors"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin mr-2" />
                  Sincronizando...
                </>
              ) : (
                'Sincronizar wallet conectada'
              )}
            </button>

            <p className="text-[#666666] text-xs">
              Conecta tu wallet con el botón de RainbowKit en el header y luego sincronízala aquí para asociarla de forma persistente a tu cuenta.
            </p>
          </div>
        </div>
      </div>

      {(message || error) && (
        <div className={`p-4 rounded-lg ${message ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
          {message && <p className="text-green-400 text-sm">{message}</p>}
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
      )}

      <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Historial de Transacciones</h2>
        <div className="text-[#666666] text-sm">
          <p>No hay transacciones recientes.</p>
          <p className="mt-2">Las transacciones aparecerán aquí cuando realices operaciones en el mercado.</p>
        </div>
      </div>
    </div>
  );
}
