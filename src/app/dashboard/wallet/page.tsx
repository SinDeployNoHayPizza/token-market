import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';
import { WalletPageContent } from '@/src/components/dashboard/WalletPageClient';

interface WalletData {
  address: string;
  nickname?: string;
  isPrimary?: boolean;
}

function parseWallets(walletAddress: string | null): WalletData[] {
  if (!walletAddress) return [];
  try {
    const parsed = JSON.parse(walletAddress);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default async function WalletPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  const wallets = parseWallets(dbUser?.walletAddress ?? null);

  return <WalletPageContent wallets={wallets} />;
}
