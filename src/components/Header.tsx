'use client';

import React from 'react';
import { useSession } from 'next-auth/react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { navigation } from '../data/mockData';
import { LoginButton } from './auth/LoginButton';
import { UserMenu } from './auth/UserMenu';

interface HeaderProps {
  readonly className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const { data: session, status } = useSession();
  const isLoading = status === 'loading';
  const isAuthenticated = status === 'authenticated' && !!session?.user;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[72px] bg-[#000000] border-b border-[#1A1A1A] ${className}`}>
      <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#0066FF] to-[#00D4FF]" />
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

        <div className="flex items-center gap-3">
          {isLoading ? (
            <div className="w-24 h-10 bg-[#1A1A1A] rounded-lg animate-pulse" />
          ) : isAuthenticated ? (
            <>
              <ConnectButton chainStatus="icon" showBalance={false} />
              <UserMenu />
            </>
          ) : (
            <>
              <LoginButton />
              <ConnectButton chainStatus="icon" showBalance={false} />
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
