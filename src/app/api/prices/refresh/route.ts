import { NextResponse } from 'next/server';
import { refreshTokenPrices, type Interval } from '@/src/lib/prices/fetch';

const MIN_REFRESH_INTERVAL_MS = 10000;

const VALID_INTERVALS: Interval[] = ['5m', '1h'];

let lastRefreshTime = 0;
let refreshInProgress = false;

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const intervalParam = searchParams.get('interval');
  
  const interval: Interval = (intervalParam && VALID_INTERVALS.includes(intervalParam as Interval))
    ? intervalParam as Interval
    : '1h';

  const now = Date.now();
  
  if (refreshInProgress) {
    return NextResponse.json(
      { message: 'Refresh already in progress' },
      { status: 429 }
    );
  }
  
  if (now - lastRefreshTime < MIN_REFRESH_INTERVAL_MS) {
    const waitTime = MIN_REFRESH_INTERVAL_MS - (now - lastRefreshTime);
    return NextResponse.json(
      { message: `Rate limited. Wait ${Math.ceil(waitTime / 1000)} seconds` },
      { status: 429 }
    );
  }
  
  try {
    refreshInProgress = true;
    lastRefreshTime = now;
    
    await refreshTokenPrices(interval);
    
    return NextResponse.json({ success: true, interval });
  } catch (error) {
    console.error('[Prices/refresh] Error:', error);
    return NextResponse.json(
      { error: 'Failed to refresh prices' },
      { status: 500 }
    );
  } finally {
    refreshInProgress = false;
  }
}
