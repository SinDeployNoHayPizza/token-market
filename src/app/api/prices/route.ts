import { NextResponse } from 'next/server';
import { getTokenPricesFromDB, isCacheStale, refreshTokenPrices } from '@/src/lib/prices/fetch';

const REFRESH_INTERVAL_SECONDS = 10;

let refreshPromise: Promise<void> | null = null;

export async function GET() {
  try {
    const stale = await isCacheStale(60);
    
    if (stale && !refreshPromise) {
      refreshPromise = refreshTokenPrices().finally(() => {
        refreshPromise = null;
      });
    }
    
    const prices = await getTokenPricesFromDB();
    
    return NextResponse.json({
      data: prices,
      cached: !stale,
      lastUpdated: prices[0]?.lastUpdatedAt || null,
    });
  } catch (error) {
    console.error('[Prices API] Error fetching prices:', error);
    
    const prices = await getTokenPricesFromDB().catch(() => []);
    
    return NextResponse.json(
      {
        error: 'Failed to fetch prices',
        data: prices,
        cached: true,
      },
      { status: 500 }
    );
  }
}
