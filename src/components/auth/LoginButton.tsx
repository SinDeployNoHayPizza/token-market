'use client';

import { signIn } from 'next-auth/react';

interface LoginButtonProps {
  className?: string;
  callbackUrl?: string;
}

export function LoginButton({ className = '', callbackUrl = '/' }: LoginButtonProps) {
  return (
    <button
      onClick={() => signIn('google', { callbackUrl })}
      className={`px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold rounded-lg transition-colors ${className}`}
    >
      Sign In
    </button>
  );
}
