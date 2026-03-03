import React from 'react';

interface HeroProps {
  readonly className?: string;
}

export const Hero: React.FC<HeroProps> = ({ className = '' }) => {
  return (
    <section className={`relative pt-[72px] min-h-[600px] bg-gradient-to-b from-[#001a33] to-[#000000] ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            Trade Crypto with Confidence
          </h1>
          <p className="text-[#B0B0B0] text-lg max-w-xl mx-auto">
            The world&apos;s most trusted cryptocurrency exchange. Buy, sell, and trade with confidence.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-[#1A1A1A] rounded-2xl p-6 border border-[#252525]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white font-medium">Convert</span>
            <span className="text-[#B0B0B0] text-sm">Best rate guarantee</span>
          </div>
          
          <div className="space-y-3">
            <div className="bg-[#252525] rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
                    ₿
                  </div>
                  <span className="text-white font-medium">BTC</span>
                </div>
                <input
                  type="text"
                  value="1.00"
                  className="bg-transparent text-white text-right text-xl font-semibold w-32 outline-none"
                  readOnly
                />
              </div>
            </div>

            <div className="flex justify-center">
              <button className="w-10 h-10 rounded-full bg-[#0066FF] flex items-center justify-center text-white">
                ↓↑
              </button>
            </div>

            <div className="bg-[#252525] rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#00D4FF] flex items-center justify-center text-white text-sm font-bold">
                    $
                  </div>
                  <span className="text-white font-medium">USDT</span>
                </div>
                <input
                  type="text"
                  value="67,432.18"
                  className="bg-transparent text-white text-right text-xl font-semibold w-32 outline-none"
                  readOnly
                />
              </div>
            </div>
          </div>

          <button className="w-full mt-6 py-3 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold rounded-xl transition-colors">
            Convert
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
