import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/src/lib/db';
import { users } from '@/src/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email y contraseña son obligatorios' }, { status: 400 });
    }

    const existing = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (existing?.passwordHash) {
      return NextResponse.json({ error: 'Ya existe un usuario con ese email' }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    if (existing && !existing.passwordHash) {
      // Usuario creado por OAuth: añadimos contraseña
      await db
        .update(users)
        .set({ passwordHash, name: name ?? existing.name })
        .where(eq(users.id, existing.id));

      return NextResponse.json({ ok: true });
    }

    await db.insert(users).values({
      name: name ?? null,
      email,
      passwordHash,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error en registro', error);
    return NextResponse.json({ error: 'Error interno en el registro' }, { status: 500 });
  }
}


