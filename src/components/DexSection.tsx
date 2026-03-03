import React from 'react';
import { dexPairs } from '../data/mockData';

interface DexSectionProps {
  readonly className?: string;
}

export const DexSection: React.FC<DexSectionProps> = ({ className = '' }) => {
  return (
    <section className={`bg-[#000000] py-16 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Decentralized Exchange</h2>
            <p className="text-[#B0B0B0] mb-6">
              Trade directly from your wallet with the lowest fees and fastest execution.
            </p>
            
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search tokens or pairs..."
                className="w-full bg-[#1A1A1A] border border-[#252525] rounded-xl py-3 px-4 text-white placeholder-[#666666] outline-none focus:border-[#0066FF] transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#666666]">🔍</span>
            </div>

            <button className="px-6 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold rounded-xl transition-colors">
              Launch DEX
            </button>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#252525]">
            <h3 className="text-white font-semibold mb-4">Popular Pairs</h3>
            <div className="space-y-3">
              {dexPairs.map((pair, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-[#252525] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-[#0066FF] flex items-center justify-center text-white text-xs">
                        {pair.base.charAt(0)}
                      </div>
                      <div className="w-6 h-6 rounded-full bg-[#00D4FF] flex items-center justify-center text-white text-xs">
                        {pair.quote.charAt(0)}
                      </div>
                    </div>
                    <span className="text-white font-medium">{pair.base}/{pair.quote}</span>
                  </div>
                  <span className="text-[#B0B0B0] text-sm">Vol: ${pair.volume}K</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DexSection;
