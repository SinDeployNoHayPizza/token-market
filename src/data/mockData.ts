export const navigation = [
  { label: 'Markets', href: '/markets' },
  { label: 'DEX', href: '/dex' },
  { label: 'Trade', href: '/trade' },
  { label: 'Wallet', href: '/wallet' },
  { label: 'Dashboard', href: '/dashboard' },
];

export const cryptoPrices = [
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 67432.18,
    change24h: 2.34,
    graphData: [65, 68, 67, 70, 72, 69, 74, 76, 73, 78, 80, 77],
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3521.45,
    change24h: 1.87,
    graphData: [32, 34, 33, 35, 36, 34, 37, 38, 36, 39, 40, 38],
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    price: 142.67,
    change24h: -0.54,
    graphData: [15, 14, 16, 15, 14, 13, 14, 15, 14, 13, 12, 14],
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    price: 584.23,
    change24h: 0.92,
    graphData: [56, 57, 58, 57, 59, 58, 60, 59, 61, 60, 59, 58],
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    price: 0.5234,
    change24h: -1.23,
    graphData: [5, 4.5, 5.2, 4.8, 5, 4.6, 5.1, 4.9, 5, 4.7, 5.2, 5],
  },
  {
    id: 'ada',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.4521,
    change24h: 3.21,
    graphData: [4, 4.2, 4.3, 4.5, 4.4, 4.6, 4.8, 4.7, 4.9, 5, 4.8, 4.5],
  },
];

export const dexPairs = [
  { base: 'BTC', quote: 'ETH', volume: '12,543' },
  { base: 'ETH', quote: 'USDT', volume: '8,921' },
  { base: 'SOL', quote: 'USDC', volume: '6,234' },
  { base: 'BNB', quote: 'BTC', volume: '5,102' },
  { base: 'XRP', quote: 'USDT', volume: '4,876' },
];

export const features = [
  {
    id: 'buy-sell',
    title: 'Buy & Sell Crypto',
    description: 'Instant transactions with multiple payment methods',
    icon: 'credit_card',
  },
  {
    id: 'real-time',
    title: 'Real-time Prices',
    description: 'Track market movements with live data feeds',
    icon: 'show_chart',
  },
  {
    id: 'fast-trading',
    title: 'Fast Trading',
    description: 'Execute trades in milliseconds with low fees',
    icon: 'bolt',
  },
];

export const footerLinks = {
  platform: [
    { label: 'Markets', href: '/markets' },
    { label: 'Exchange', href: '/exchange' },
    { label: 'Earn', href: '/earn' },
    { label: 'Wallet', href: '/wallet' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'API Documentation', href: '/api-docs' },
    { label: 'Fees', href: '/fees' },
    { label: 'Security', href: '/security' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/blog' },
  ],
};

export const socialLinks = [
  { name: 'Twitter', icon: 'twitter' },
  { name: 'Telegram', icon: 'telegram' },
  { name: 'Discord', icon: 'discord' },
  { name: 'GitHub', icon: 'github' },
];
