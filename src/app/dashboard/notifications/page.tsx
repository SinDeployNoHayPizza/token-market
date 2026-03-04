import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { Bell } from 'lucide-react';

export default async function NotificationsPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-[#1A1A1A]">
          <Bell size={24} className="text-[#0066FF]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Notificaciones</h1>
          <p className="text-[#B0B0B0] text-sm mt-1">Gestiona cómo recibes notificaciones</p>
        </div>
      </div>

      <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Preferencias de Notificaciones</h2>
        
        <div className="space-y-4">
          <NotificationToggle
            title="Notificaciones de email"
            description="Recibe actualizaciones por email"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Alertas de mercado"
            description="Notificaciones sobre cambios de precio"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Actividad de wallet"
            description="Notificaciones sobre transacciones"
            defaultChecked={true}
          />
          <NotificationToggle
            title="Newsletter"
            description="Noticias y actualizaciones del proyecto"
            defaultChecked={false}
          />
        </div>
      </div>
    </div>
  );
}

function NotificationToggle({
  title,
  description,
  defaultChecked,
}: {
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-[#0A0A0A] border border-[#1A1A1A]">
      <div>
        <h3 className="text-white text-sm font-medium">{title}</h3>
        <p className="text-[#666666] text-xs">{description}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
        <div className="w-11 h-6 bg-[#1A1A1A] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0066FF]"></div>
      </label>
    </div>
  );
}
