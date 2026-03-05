import { NextResponse } from 'next/server';
import { refreshTokenPrices, isCacheStale } from '@/src/lib/prices/fetch';

const MIN_REFRESH_INTERVAL_MS = 10000;

let lastRefreshTime = 0;
let refreshInProgress = false;

export async function POST() {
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
    
    await refreshTokenPrices();
    
    return NextResponse.json({ success: true });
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
