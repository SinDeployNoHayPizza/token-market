import React from 'react';
import { cryptoPrices } from '../data/mockData';

interface MarketTableProps {
  readonly className?: string;
}

const MiniGraph: React.FC<{ data: number[]; positive: boolean }> = ({ data, positive }) => {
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

export const MarketTable: React.FC<MarketTableProps> = ({ className = '' }) => {
  return (
    <section className={`bg-[#1A1A1A] py-16 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-2xl font-bold text-white mb-8">Market Overview</h2>
        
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
              {cryptoPrices.map((crypto) => (
                <tr
                  key={crypto.id}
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
                    ${crypto.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className={`text-right py-4 px-4 font-medium ${crypto.change24h >= 0 ? 'text-[#00C853]' : 'text-[#FF3D00]'}`}>
                    {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h}%
                  </td>
                  <td className="text-right py-4 px-4">
                    <MiniGraph data={crypto.graphData} positive={crypto.change24h >= 0} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default MarketTable;
