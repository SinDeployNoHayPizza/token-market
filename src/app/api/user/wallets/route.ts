import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/src/lib/auth';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';

interface WalletData {
  address: string;
  nickname?: string;
  isPrimary?: boolean;
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const body = await req.json();
    const { wallets } = body as { wallets: WalletData[] };

    if (!wallets || !Array.isArray(wallets)) {
      return NextResponse.json({ error: 'Datos inválidos' }, { status: 400 });
    }

    const walletAddressJson = JSON.stringify(wallets);

    await db
      .update(users)
      .set({ walletAddress: walletAddressJson })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({ 
      success: true, 
      wallets 
    });
  } catch (error) {
    console.error('Error updating wallets:', error);
    return NextResponse.json(
      { error: 'Error al actualizar las wallets' },
      { status: 500 }
    );
  }
}
