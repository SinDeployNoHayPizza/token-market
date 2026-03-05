'use client';

import { useState } from 'react';
import { useAccount, useDisconnect } from 'wagmi';
import { Wallet, RefreshCw, CheckCircle, XCircle, Copy, ExternalLink, Plus, Trash2, Star, LogOut } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface WalletData {
  address: string;
  nickname?: string;
  isPrimary?: boolean;
}

interface WalletPageProps {
  wallets: WalletData[];
}

export function WalletPageContent({ wallets: initialWallets }: WalletPageProps) {
  const { address: connectedAddress, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const [wallets, setWallets] = useState<WalletData[]>(initialWallets);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nickname, setNickname] = useState('');

  const handleAddWallet = async () => {
    if (!connectedAddress) return;
    
    const addressLower = connectedAddress.toLowerCase();
    const exists = wallets.some(w => w.address.toLowerCase() === addressLower);
    
    if (exists) {
      setError('Esta wallet ya está guardada.');
      return;
    }

    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const newWallet: WalletData = {
        address: connectedAddress,
        nickname: nickname || undefined,
        isPrimary: wallets.length === 0,
      };

      const updatedWallets = [...wallets, newWallet];

      const res = await fetch('/api/user/wallets', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallets: updatedWallets }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'No se pudo guardar la wallet.');
      } else {
        setWallets(updatedWallets);
        setNickname('');
        setMessage('Wallet guardada. Desconecta esta wallet y conecta otra para añadir más.');
      }
    } catch {
      setError('Error inesperado al guardar la wallet.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveWallet = async (addressToRemove: string) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const updatedWallets = wallets.filter(w => w.address.toLowerCase() !== addressToRemove.toLowerCase());

      const res = await fetch('/api/user/wallets', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallets: updatedWallets }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'No se pudo eliminar la wallet.');
      } else {
        setWallets(updatedWallets);
        setMessage('Wallet eliminada correctamente.');
      }
    } catch {
      setError('Error inesperado al eliminar la wallet.');
    } finally {
      setLoading(false);
    }
  };

  const handleSetPrimary = async (address: string) => {
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const updatedWallets = wallets.map(w => ({
        ...w,
        isPrimary: w.address.toLowerCase() === address.toLowerCase(),
      }));

      const res = await fetch('/api/user/wallets', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallets: updatedWallets }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'No se pudo establecer la wallet primaria.');
      } else {
        setWallets(updatedWallets);
        setMessage('Wallet primaria actualizada.');
      }
    } catch {
      setError('Error inesperado al establecer la wallet primaria.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const explorerUrl = connectedAddress ? `https://etherscan.io/address/${connectedAddress}` : '';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Wallets</h1>
        <p className="text-[#B0B0B0] text-sm mt-1">Gestiona tus wallets asociadas</p>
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

            {isConnected && connectedAddress && (
              <div className="p-3 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A]">
                <span className="text-[#B0B0B0] text-sm block mb-2">Dirección</span>
                <div className="flex items-center gap-2">
                  <code className="text-white text-sm font-mono break-all flex-1">{connectedAddress}</code>
                  <button
                    onClick={() => copyToClipboard(connectedAddress)}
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
                <button
                  onClick={() => disconnect()}
                  className="mt-3 w-full inline-flex items-center justify-center px-3 py-2 rounded-lg border border-red-500/20 hover:border-red-500 text-red-400 text-sm transition-colors"
                >
                  <LogOut size={16} className="mr-2" />
                  Desconectar wallet
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#1A1A1A]">
              <Plus size={24} className="text-[#0066FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Añadir Wallet</h2>
              <p className="text-[#666666] text-sm">Guarda una wallet en tu cuenta</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[#B0B0B0] text-sm block mb-2">
                Nombre (opcional)
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Mi wallet principal"
                className="w-full px-4 py-2 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A] text-white text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>

            <button
              type="button"
              disabled={!isConnected || !connectedAddress || loading}
              onClick={handleAddWallet}
              className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 disabled:cursor-not-allowed text-sm font-semibold text-white transition-colors"
            >
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin mr-2" />
                  Guardando...
                </>
              ) : isConnected && connectedAddress ? (
                <>
                  <Plus size={18} className="mr-2" />
                  Añadir esta wallet
                </>
              ) : (
                <>
                  <Wallet size={18} className="mr-2" />
                  Conecta una wallet
                </>
              )}
            </button>

            {isConnected && (
              <p className="text-[#00D4FF] text-xs mt-2 text-center">
                Wallet conectada: {connectedAddress?.slice(0, 6)}...{connectedAddress?.slice(-4)}
              </p>
            )}

            <div className="mt-4 pt-4 border-t border-[#1A1A1A]">
              <p className="text-[#B0B0B0] text-xs mb-3">¿Otra wallet? Desconecta la actual y conecta otra:</p>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </div>

            <p className="text-[#666666] text-xs">
              Conecta tu wallet con el botón de RainbowKit y luego añade aquí para asociarla a tu cuenta.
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
        <h2 className="text-lg font-semibold text-white mb-4">Wallets Guardadas ({wallets.length})</h2>
        
        {wallets.length === 0 ? (
          <div className="text-[#666666] text-sm">
            <p>No hay wallets guardadas.</p>
            <p className="mt-2">Conecta una wallet y añádela para guardarla en tu cuenta.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {wallets.map((wallet, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-lg border ${
                  wallet.isPrimary 
                    ? 'bg-[#0066FF]/10 border-[#0066FF]' 
                    : 'bg-[#0A0A0A] border-[#1A1A1A]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <code className="text-white text-sm font-mono break-all">{wallet.address}</code>
                      {wallet.isPrimary && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-[#0066FF] text-white">
                          Principal
                        </span>
                      )}
                    </div>
                    {wallet.nickname && (
                      <p className="text-[#B0B0B0] text-sm mt-1">📛 {wallet.nickname}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {!wallet.isPrimary && (
                      <button
                        onClick={() => handleSetPrimary(wallet.address)}
                        disabled={loading}
                        className="p-2 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-yellow-400 transition-colors"
                        title="Establecer como principal"
                      >
                        <Star size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => copyToClipboard(wallet.address)}
                      className="p-2 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-white transition-colors"
                      title="Copiar"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      onClick={() => handleRemoveWallet(wallet.address)}
                      disabled={loading}
                      className="p-2 rounded hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-red-400 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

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
