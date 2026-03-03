import React from 'react';
import { navigation } from '../data/mockData';

interface HeaderProps {
  readonly className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[72px] bg-[#000000] border-b border-[#1A1A1A] ${className}`}>
      <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00D4FF]" />
          <span className="text-white text-xl font-semibold">Token Market</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[#B0B0B0] hover:text-white transition-colors text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold rounded-lg transition-colors">
          Connect Wallet
        </button>
      </div>
    </header>
  );
};

export default Header;
