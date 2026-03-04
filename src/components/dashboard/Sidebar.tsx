'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Users,
  TrendingUp,
  LineChart,
  Shield,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';

const navItems = [
  { href: '/dashboard', label: 'Resumen', icon: LayoutDashboard },
  { href: '/dashboard/wallet', label: 'Wallet', icon: Wallet },
  { href: '/dashboard/p2p', label: 'P2P', icon: Users },
  { href: '/dashboard/staking', label: 'Staking', icon: TrendingUp },
  { href: '/dashboard/market', label: 'Market', icon: LineChart },
  { href: '/dashboard/security', label: 'Seguridad', icon: Shield },
  { href: '/dashboard/notifications', label: 'Notificaciones', icon: Bell },
  { href: '/dashboard/preferences', label: 'Preferencias', icon: Settings },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-[#0A0A0A] border-r border-[#1A1A1A] flex flex-col transition-all duration-200 ease-in-out z-50 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-[#1A1A1A]">
        {!isCollapsed && (
          <span className="text-white font-bold text-lg">TokenMarket</span>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-[#1A1A1A] text-[#B0B0B0] hover:text-white transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#0066FF] text-white'
                      : 'text-[#B0B0B0] hover:bg-[#1A1A1A] hover:text-white'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon size={20} />
                  {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[#1A1A1A] p-4">
        {!isCollapsed && session?.user && (
          <div className="flex items-center gap-3 mb-3">
            {session.user.image ? (
              <Image
                src={session.user.image}
                alt={session.user.name || 'User'}
                width={32}
                height={32}
                className="rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#0066FF] to-[#00D4FF] flex items-center justify-center text-white text-sm font-semibold">
                {session.user.name?.charAt(0) || session.user.email?.charAt(0) || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{session.user.name || 'Usuario'}</p>
              <p className="text-[#666666] text-xs truncate">{session.user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-[#B0B0B0] hover:bg-[#1A1A1A] hover:text-white transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title={isCollapsed ? 'Cerrar sesión' : undefined}
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="text-sm font-medium">Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  );
}
