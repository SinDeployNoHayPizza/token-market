import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { Shield } from 'lucide-react';

export default async function SecurityPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#1A1A1A]">
          <Shield size={24} className="text-[#0066FF]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Seguridad</h1>
          <p className="text-[#B0B0B0] text-sm mt-1">Gestiona la seguridad de tu cuenta</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Cambiar Contraseña</h2>
          <p className="text-[#666666] text-sm mb-4">
            Actualiza tu contraseña para mantener tu cuenta segura.
          </p>
          <button className="px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-sm font-semibold text-white transition-colors">
            Cambiar contraseña
          </button>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Autenticación de Dos Factores (2FA)</h2>
          <p className="text-[#666666] text-sm mb-4">
            Añade una capa extra de seguridad a tu cuenta.
          </p>
          <button className="px-4 py-2 rounded-lg border border-[#1A1A1A] hover:border-[#0066FF] text-sm font-semibold text-white transition-colors">
            Habilitar 2FA
          </button>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Sesiones Activas</h2>
          <p className="text-[#666666] text-sm mb-4">
            Revisa y gestiona los dispositivos que tienen acceso a tu cuenta.
          </p>
          <button className="px-4 py-2 rounded-lg border border-[#1A1A1A] hover:border-[#0066FF] text-sm font-semibold text-white transition-colors">
            Ver sesiones
          </button>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Eliminar Cuenta</h2>
          <p className="text-[#666666] text-sm mb-4">
            Elimina permanentemente tu cuenta y todos tus datos.
          </p>
          <button className="px-4 py-2 rounded-lg border border-red-500/20 hover:border-red-500 text-red-400 text-sm font-semibold transition-colors">
            Eliminar cuenta
          </button>
        </div>
      </div>
    </div>
  );
}
