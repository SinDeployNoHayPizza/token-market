import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/auth';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }

  try {
    const { walletAddress } = await request.json();

    if (!walletAddress) {
      return NextResponse.json({ error: 'walletAddress es obligatorio' }, { status: 400 });
    }

    await db
      .update(users)
      .set({ walletAddress })
      .where(eq(users.id, session.user.id));

    return NextResponse.json({ ok: true, walletAddress });
  } catch (error) {
    console.error('Error al actualizar wallet', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}


