-- Migrar datos existentes de walletAddress a user_wallet
INSERT INTO "user_wallet" ("id", "userId", "address", "nickname", "isPrimary", "createdAt")
SELECT 
    gen_random_uuid()::text,
    "id",
    "walletAddress",
    NULL,
    true,
    NOW()
FROM "user"
WHERE "walletAddress" IS NOT NULL;

-- Ahora eliminar la columna
ALTER TABLE "user" DROP COLUMN "walletAddress";

-- Crear la nueva tabla si no existe
CREATE TABLE IF NOT EXISTS "user_wallet" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"address" text NOT NULL,
	"nickname" text,
	"isPrimary" boolean DEFAULT false,
	"createdAt" timestamp
);

-- Agregar foreign key si no existe
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints 
        WHERE constraint_name = 'user_wallet_userId_user_id_fk'
    ) THEN
        ALTER TABLE "user_wallet" ADD CONSTRAINT "user_wallet_userId_user_id_fk" 
        FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade;
    END IF;
END $$;
