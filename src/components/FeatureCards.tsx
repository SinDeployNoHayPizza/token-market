import React from 'react';
import { features } from '../data/mockData';

interface FeatureCardsProps {
  readonly className?: string;
}

const iconMap: Record<string, string> = {
  credit_card: '💳',
  show_chart: '📊',
  bolt: '⚡',
};

export const FeatureCards: React.FC<FeatureCardsProps> = ({ className = '' }) => {
  return (
    <section className={`bg-[#000000] py-16 ${className}`}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#252525] hover:border-[#0066FF] transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0066FF]/20 flex items-center justify-center text-2xl mb-4">
                {iconMap[feature.icon]}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-[#B0B0B0]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
