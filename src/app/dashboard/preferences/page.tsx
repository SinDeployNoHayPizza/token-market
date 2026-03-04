import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { Settings, Globe, Palette, Mail } from 'lucide-react';

export default async function PreferencesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#1A1A1A]">
          <Settings size={24} className="text-[#0066FF]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Preferencias</h1>
          <p className="text-[#B0B0B0] text-sm mt-1">Personaliza tu experiencia</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={20} className="text-[#0066FF]" />
            <h2 className="text-lg font-semibold text-white">Idioma</h2>
          </div>
          <p className="text-[#666666] text-sm mb-4">
            Selecciona el idioma de la interfaz.
          </p>
          <select className="w-full px-4 py-2 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A] text-white text-sm focus:outline-none focus:border-[#0066FF]">
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette size={20} className="text-[#0066FF]" />
            <h2 className="text-lg font-semibold text-white">Tema</h2>
          </div>
          <p className="text-[#666666] text-sm mb-4">
            Elige el tema de la aplicación.
          </p>
          <select className="w-full px-4 py-2 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A] text-white text-sm focus:outline-none focus:border-[#0066FF]">
            <option value="dark">Oscuro</option>
            <option value="light" disabled>Claro (próximamente)</option>
            <option value="system" disabled>Sistema (próximamente)</option>
          </select>
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Mail size={20} className="text-[#0066FF]" />
            <h2 className="text-lg font-semibold text-white">Email de Contacto</h2>
          </div>
          <p className="text-[#666666] text-sm mb-4">
            Tu email registrado en la plataforma.
          </p>
          <input
            type="email"
            value={session.user.email || ''}
            disabled
            className="w-full px-4 py-2 rounded-lg bg-[#1A1A1A] border border-[#1A1A1A] text-[#B0B0B0] text-sm"
          />
        </div>

        <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={20} className="text-[#0066FF]" />
            <h2 className="text-lg font-semibold text-white">Zona Horaria</h2>
          </div>
          <p className="text-[#666666] text-sm mb-4">
            Selecciona tu zona horaria.
          </p>
          <select className="w-full px-4 py-2 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A] text-white text-sm focus:outline-none focus:border-[#0066FF]">
            <option value="Europe/Madrid">Madrid (GMT+1)</option>
            <option value="America/New_York">Nueva York (GMT-5)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>
    </div>
  );
}
