'use client';

import { useAccount } from 'wagmi';

interface WalletData {
  address: string;
  nickname?: string;
  isPrimary?: boolean;
}

interface WalletStatusProps {
  wallets: WalletData[];
}

export function WalletStatus({ wallets }: WalletStatusProps) {
  const { address: connectedAddress, isConnected } = useAccount();

  const primaryWallet = wallets.find(w => w.isPrimary) || wallets[0];
  const hasWallets = wallets.length > 0;
  const isWalletConnectedNow = isConnected && connectedAddress;

  const isConnectedWalletSaved = wallets.some(
    w => w.address.toLowerCase() === connectedAddress?.toLowerCase()
  );

  if (hasWallets && isWalletConnectedNow && isConnectedWalletSaved) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-green-400 text-sm">Wallet conectada</span>
        </div>
        <p className="text-[#B0B0B0] text-sm font-mono break-all">{connectedAddress}</p>
        {primaryWallet && primaryWallet.nickname && (
          <p className="text-[#666666] text-xs">📛 {primaryWallet.nickname}</p>
        )}
        <a
          href="/dashboard/wallet"
          className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
        >
          Gestionar wallets →
        </a>
      </div>
    );
  }

  if (hasWallets && !isWalletConnectedNow) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
          <span className="text-yellow-400 text-sm">{wallets.length} wallet(s) guardada(s)</span>
        </div>
        <div className="max-h-32 overflow-y-auto space-y-2">
          {wallets.map((wallet, idx) => (
            <div key={idx} className="p-2 rounded bg-[#0A0A0A] border border-[#1A1A1A]">
              <p className="text-[#B0B0B0] text-xs font-mono break-all">{wallet.address}</p>
              {wallet.nickname && (
                <p className="text-[#666666] text-xs">📛 {wallet.nickname}</p>
              )}
            </div>
          ))}
        </div>
        <a
          href="/dashboard/wallet"
          className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
        >
          Conectar wallet →
        </a>
      </div>
    );
  }

  if (!hasWallets && isWalletConnectedNow) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-green-400 text-sm">Wallet conectada (sin guardar)</span>
        </div>
        <p className="text-[#B0B0B0] text-sm font-mono break-all">{connectedAddress}</p>
        <p className="text-[#666666] text-xs">
         Tienes una wallet conectada pero no está asociada a tu cuenta.
        </p>
        <a
          href="/dashboard/wallet"
          className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
        >
          Guardar wallet →
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
        <span className="text-yellow-400 text-sm">Sin wallet asociada</span>
      </div>
      <p className="text-[#666666] text-sm">
        Conecta tu wallet para acceder a todas las funcionalidades del dashboard.
      </p>
      <a
        href="/dashboard/wallet"
        className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
      >
        Conectar wallet →
      </a>
    </div>
  );
}
