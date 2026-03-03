import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { UserDashboard } from '@/src/components/dashboard/UserDashboard';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  const user = {
    ...session.user,
    walletAddress: dbUser?.walletAddress ?? null,
  };

  return <UserDashboard user={user} />;
}

