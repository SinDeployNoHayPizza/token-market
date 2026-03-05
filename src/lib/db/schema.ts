import { integer, jsonb, numeric, pgTable, text, timestamp, primaryKey } from 'drizzle-orm/pg-core';

export const tokenPrices = pgTable('token_prices', {
  symbol: text('symbol').primaryKey(),
  name: text('name').notNull(),
  price: numeric('price', { precision: 30, scale: 8 }).notNull(),
  currency: text('currency').notNull().default('USD'),
  change24h: numeric('change24h', { precision: 10, scale: 4 }),
  marketCap: numeric('market_cap', { precision: 30, scale: 2 }),
  lastUpdatedAt: timestamp('lastUpdatedAt', { mode: 'date' }).notNull(),
  priceHistory: jsonb('price_history').$type<Record<string, number[]>>().default({}),
});

export const users = pgTable('user', {
  id: text('id')
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text('name'),
  email: text('email').notNull(),
  emailVerified: timestamp('emailVerified', { mode: 'date' }),
  image: text('image'),
  // Hash de contraseña para login por email/password
  passwordHash: text('passwordHash'),
  // Dirección de wallet asociada al usuario (para Web3) - JSON array de direcciones
  walletAddress: text('walletAddress'),
});

export const accounts = pgTable(
  'account',
  {
    userId: text('userId')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: text('type').notNull(),
    provider: text('provider').notNull(),
    providerAccountId: text('providerAccountId').notNull(),
    refresh_token: text('refresh_token'),
    access_token: text('access_token'),
    expires_at: integer('expires_at'),
    token_type: text('token_type'),
    scope: text('scope'),
    id_token: text('id_token'),
    session_state: text('session_state'),
  },
  (account) => ({
    compoundKey: primaryKey({
      columns: [account.provider, account.providerAccountId],
    }),
  })
);

export const sessions = pgTable('session', {
  sessionToken: text('sessionToken').primaryKey(),
  userId: text('userId')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expires: timestamp('expires', { mode: 'date' }).notNull(),
});

export const verificationTokens = pgTable(
  'verificationToken',
  {
    identifier: text('identifier').notNull(),
    token: text('token').notNull(),
    expires: timestamp('expires', { mode: 'date' }).notNull(),
  },
  (verificationToken) => ({
    compositePk: primaryKey({
      columns: [verificationToken.identifier, verificationToken.token],
    }),
  })
);
