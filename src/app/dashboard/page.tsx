import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';
import { Wallet, TrendingUp, Users, Activity } from 'lucide-react';

export default async function DashboardOverviewPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  const hasWallet = !!dbUser?.walletAddress;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Resumen</h1>
        <p className="text-[#B0B0B0] text-sm mt-1">Bienvenido de nuevo, {session.user.name || 'Usuario'}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Balance Total"
          value="$0.00"
          icon={Wallet}
          description="En tokens"
        />
        <StatCard
          title="P2P Activo"
          value="$0.00"
          icon={Users}
          description="Trading activo"
        />
        <StatCard
          title="Staking"
          value="$0.00"
          icon={TrendingUp}
          description="Tokens en stake"
        />
        <StatCard
          title="Transacciones"
          value="0"
          icon={Activity}
          description="Este mes"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Estado de Wallet</h2>
          {hasWallet ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-green-400 text-sm">Wallet conectada</span>
              </div>
              <p className="text-[#B0B0B0] text-sm font-mono break-all">{dbUser?.walletAddress}</p>
              <a
                href="/dashboard/wallet"
                className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                Gestionar wallet →
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span className="text-yellow-400 text-sm">Sin wallet asociada</span>
              </div>
              <p className="text-[#666666] text-sm">
                Conecta tu wallet para acceder a todas las funcionalidades del dashboard.
              </p>
              <a
                href="/dashboard/wallet"
                className="inline-block mt-2 text-sm text-[#0066FF] hover:text-[#0052CC] transition-colors"
              >
                Conectar wallet →
              </a>
            </div>
          )}
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Actividad Reciente</h2>
          <div className="text-[#666666] text-sm">
            <p>No hay actividad reciente.</p>
            <p className="mt-2">Conecta tu wallet y empieza a operar para ver tu historial aquí.</p>
          </div>
        </div>
      </div>

      <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Accesos Rápidos</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <QuickAction
            title="Comprar Tokens"
            description="Explora el mercado"
            href="/dashboard/market"
          />
          <QuickAction
            title="Trading P2P"
            description="Opera peer-to-peer"
            href="/dashboard/p2p"
          />
          <QuickAction
            title="Staking"
            description="Gana recompensas"
            href="/dashboard/staking"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  description,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  description: string;
}) {
  return (
    <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[#B0B0B0] text-sm">{title}</span>
        <div className="p-2 rounded-lg bg-[#1A1A1A]">
          <Icon size={18} className="text-[#0066FF]" />
        </div>
      </div>
      <p className="text-white text-2xl font-bold">{value}</p>
      <p className="text-[#666666] text-xs mt-1">{description}</p>
    </div>
  );
}

function QuickAction({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="block p-4 rounded-xl border border-[#1A1A1A] hover:border-[#0066FF] hover:bg-[#0A0A0A] transition-colors group"
    >
      <h3 className="text-white font-medium group-hover:text-[#0066FF] transition-colors">{title}</h3>
      <p className="text-[#666666] text-sm mt-1">{description}</p>
    </a>
  );
}
