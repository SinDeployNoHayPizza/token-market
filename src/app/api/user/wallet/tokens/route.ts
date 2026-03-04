import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/src/lib/auth';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';
import { getAlchemy, type SupportedChainId } from '@/src/lib/alchemy';

function parseChainId(value: string | null): SupportedChainId {
  const raw = Number(value ?? '');
  if (raw === 1 || raw === 8453 || raw === 11155111 || raw === 84532) return raw;
  return 8453; // default: Base mainnet
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }

  const url = new URL(request.url);
  const chainId = parseChainId(url.searchParams.get('chainId'));

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });

  if (!user?.walletAddress) {
    return NextResponse.json({ error: 'El usuario no tiene wallet asociada' }, { status: 400 });
  }

  try {
    const alchemy = getAlchemy(chainId);

    // Native balance separado (así lo puedes mostrar aparte)
    const nativeBalance = await alchemy.core.getBalance(user.walletAddress, 'latest');

    // Listado de tokens (ERC20) detectados por Alchemy para el owner
    const tokenBalances = await alchemy.core.getTokenBalances(user.walletAddress);

    // Opcional: filtrar solo los que tengan balance distinto de 0
    const nonZero = tokenBalances.tokenBalances.filter((t) => t.tokenBalance && t.tokenBalance !== '0x0');

    // Enriquecer con metadata (en paralelo)
    const tokens = await Promise.all(
      nonZero.slice(0, 200).map(async (t) => {
        const meta = await alchemy.core.getTokenMetadata(t.contractAddress);
        return {
          contractAddress: t.contractAddress,
          tokenBalance: t.tokenBalance,
          decimals: meta.decimals ?? null,
          symbol: meta.symbol ?? null,
          name: meta.name ?? null,
          logo: meta.logo ?? null,
        };
      })
    );

    return NextResponse.json({
      chainId,
      walletAddress: user.walletAddress,
      nativeBalance: nativeBalance.toString(),
      tokens,
    });
  } catch (error) {
    console.error('Error al obtener tokens con Alchemy', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

