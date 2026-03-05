import { NextResponse } from 'next/server';
import { getTokenPricesFromDB, isCacheStale, refreshTokenPrices, type Interval } from '@/src/lib/prices/fetch';

const VALID_INTERVALS: Interval[] = ['5m', '1h'];

let refreshPromise: Promise<void> | null = null;
let currentInterval: Interval = '1h';

function getIntervalParam(searchParams: URLSearchParams): Interval {
  const interval = searchParams.get('interval');
  if (interval && VALID_INTERVALS.includes(interval as Interval)) {
    return interval as Interval;
  }
  return '1h';
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const interval = getIntervalParam(searchParams);
  
  try {
    const stale = await isCacheStale(60);
    
    if (currentInterval !== interval) {
      currentInterval = interval;
    }
    
    if (stale && !refreshPromise) {
      refreshPromise = refreshTokenPrices(interval).finally(() => {
        refreshPromise = null;
      });
    }
    
    const prices = await getTokenPricesFromDB(interval);
    
    return NextResponse.json({
      data: prices,
      interval,
      cached: !stale,
      lastUpdated: prices[0]?.lastUpdatedAt || null,
    });
  } catch (error) {
    console.error('[Prices API] Error fetching prices:', error);
    
    const prices = await getTokenPricesFromDB(interval).catch(() => []);
    
    return NextResponse.json(
      {
        error: 'Failed to fetch prices',
        data: prices,
        interval,
        cached: true,
      },
      { status: 500 }
    );
  }
}
