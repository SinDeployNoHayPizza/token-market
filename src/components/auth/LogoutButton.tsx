'use client';

import { signOut } from 'next-auth/react';

interface LogoutButtonProps {
  className?: string;
}

export function LogoutButton({ className = '' }: LogoutButtonProps) {
  return (
    <button
      onClick={() => signOut({ callbackUrl: '/' })}
      className={`w-full text-left px-4 py-2 text-sm text-[#B0B0B0] hover:text-white hover:bg-[#1A1A1A] transition-colors ${className}`}
    >
      Sign Out
    </button>
  );
}
