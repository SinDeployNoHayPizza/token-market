'use client';

import { useChainId } from 'wagmi';
import { mainnet } from 'wagmi/chains';

const TESTNET_CHAINS = ['11155111', '17000', '84532'] as const;

const chainMap: Record<string, string> = {
  '1': 'Ethereum',
  '11155111': 'Sepolia',
  '17000': 'Holesky',
  '8453': 'Base',
  '84532': 'Base Sepolia',
};

export function useIsTestnet() {
  const chainId = useChainId();
  const chainIdStr = String(chainId || '');
  const isTestnet = TESTNET_CHAINS.includes(chainIdStr as typeof TESTNET_CHAINS[number]);
  const isMainnet = chainId === mainnet.id;
  
  return {
    isTestnet,
    chainName: chainMap[chainIdStr] || null,
    chainId: chainId || null,
    isMainnet,
    isConnected: !!chainId,
  };
}

export function getChainName(chainId: number): string {
  return chainMap[String(chainId)] || `Chain ${chainId}`;
}
