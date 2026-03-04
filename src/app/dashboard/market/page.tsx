import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { LineChart } from 'lucide-react';

export default async function MarketPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#1A1A1A]">
          <LineChart size={24} className="text-[#0066FF]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Market</h1>
          <p className="text-[#B0B0B0] text-sm mt-1">Compra y venta de tokens</p>
        </div>
      </div>

      <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-12 text-center">
        <LineChart size={48} className="text-[#333333] mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-white mb-2">Próximamente</h2>
        <p className="text-[#666666] text-sm max-w-md mx-auto">
          El mercado de tokens está en desarrollo. Podrás comprar y vender una variedad de tokens directamente desde el dashboard.
        </p>
      </div>
    </div>
  );
}
