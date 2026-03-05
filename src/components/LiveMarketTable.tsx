'use client';

import { useEffect, useState, useCallback } from 'react';

interface TokenPriceData {
  symbol: string;
  name: string;
  price: string;
  currency: string;
  change24h: number | null;
  lastUpdatedAt: string;
  priceHistory: number[];
}

interface ApiResponse {
  data: TokenPriceData[];
  cached: boolean;
  lastUpdated: string | null;
}

const SYMBOLS_ORDER = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'ADA'];

const MiniGraph: React.FC<{ data: number[]; positive: boolean }> = ({ data, positive }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-20 h-10 bg-[#252525] rounded animate-pulse" />
    );
  }

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const height = 40;
  const width = 80;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        fill="none"
        stroke={positive ? '#00C853' : '#FF3D00'}
        strokeWidth="2"
        points={points}
      />
    </svg>
  );
};

const SkeletonRow: React.FC = () => (
  <tr className="border-b border-[#252525]">
    <td className="py-4 px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-[#252525] animate-pulse" />
        <div>
          <div className="h-4 w-24 bg-[#252525] rounded animate-pulse mb-1" />
          <div className="h-3 w-12 bg-[#252525] rounded animate-pulse" />
        </div>
      </div>
    </td>
    <td className="text-right py-4 px-4">
      <div className="h-4 w-20 bg-[#252525] rounded animate-pulse ml-auto" />
    </td>
    <td className="text-right py-4 px-4">
      <div className="h-4 w-16 bg-[#252525] rounded animate-pulse ml-auto" />
    </td>
    <td className="text-right py-4 px-4">
      <div className="w-20 h-10 bg-[#252525] rounded animate-pulse ml-auto" />
    </td>
  </tr>
);

async function fetchPrices(): Promise<TokenPriceData[]> {
  const response = await fetch('/api/prices', {
    next: { revalidate: 30 },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch prices');
  }
  
  const json: ApiResponse = await response.json();
  return json.data;
}

async function refreshPrices(): Promise<void> {
  await fetch('/api/prices/refresh', {
    method: 'POST',
  });
}

export const LiveMarketTable: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [tokens, setTokens] = useState<TokenPriceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadPrices = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchPrices();
      
      const sortedData = [...data].sort((a, b) => {
        const aIndex = SYMBOLS_ORDER.indexOf(a.symbol);
        const bIndex = SYMBOLS_ORDER.indexOf(b.symbol);
        return aIndex - bIndex;
      });
      
      setTokens(sortedData);
      if (data[0]?.lastUpdatedAt) {
        setLastUpdated(new Date(data[0].lastUpdatedAt));
      }
    } catch (err) {
      console.error('Error loading prices:', err);
      setError('Failed to load prices');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPrices();
  }, [loadPrices]);

  const handleRefresh = useCallback(async () => {
    setLoading(true);
    try {
      await refreshPrices();
      await loadPrices();
    } catch (err) {
      console.error('Error refreshing prices:', err);
    }
  }, [loadPrices]);

  const formatPrice = (price: string): string => {
    const num = parseFloat(price);
    if (num >= 1000) {
      return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (num >= 1) {
      return num.toFixed(2);
    }
    return num.toFixed(4);
  };

  return (
    <section className={`bg-[#1A1A1A] py-16 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Market Overview</h2>
          <div className="flex items-center gap-4">
            {lastUpdated && (
              <span className="text-xs text-[#666666]">
                Updated: {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="px-3 py-1.5 text-xs bg-[#252525] text-[#B0B0B0] rounded hover:bg-[#303030] transition-colors disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-900/20 border border-red-800 rounded text-red-400 text-sm">
            {error}
          </div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#252525]">
                <th className="text-left py-4 px-4 text-[#B0B0B0] font-medium text-sm">Name</th>
                <th className="text-right py-4 px-4 text-[#B0B0B0] font-medium text-sm">Price</th>
                <th className="text-right py-4 px-4 text-[#B0B0B0] font-medium text-sm">24h Change</th>
                <th className="text-right py-4 px-4 text-[#B0B0B0] font-medium text-sm">Chart</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonRow key={i} />
                ))
              ) : (
                tokens.map((crypto) => (
                  <tr
                    key={crypto.symbol}
                    className="border-b border-[#252525] hover:bg-[#252525] transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center text-white text-xs font-bold">
                          {crypto.symbol.charAt(0)}
                        </div>
                        <div>
                          <div className="text-white font-medium">{crypto.name}</div>
                          <div className="text-[#666666] text-sm">{crypto.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-right py-4 px-4 text-white font-medium">
                      ${formatPrice(crypto.price)}
                    </td>
                    <td className={`text-right py-4 px-4 font-medium ${(crypto.change24h ?? 0) >= 0 ? 'text-[#00C853]' : 'text-[#FF3D00]'}`}>
                      {crypto.change24h !== null ? `${crypto.change24h >= 0 ? '+' : ''}${crypto.change24h.toFixed(2)}%` : '--'}
                    </td>
                    <td className="text-right py-4 px-4">
                      <MiniGraph 
                        data={crypto.priceHistory} 
                        positive={(crypto.change24h ?? 0) >= 0} 
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default LiveMarketTable;
