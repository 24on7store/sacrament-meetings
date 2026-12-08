import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

const sql = neon(process.env.DATABASE_URL!);

export interface BishopricUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

let seeded = false;

async function ensureBishopricUser(): Promise<void> {
  if (seeded) return;

  await sql`
    CREATE TABLE IF NOT EXISTS bishopric_users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;

  const existing = await sql`
    SELECT id FROM bishopric_users WHERE email = 'bishopric@oakridgeward.org' LIMIT 1
  `;

  if (existing.length === 0) {
    const hash = await bcrypt.hash('Bishopric123!', 10);
    await sql`
      INSERT INTO bishopric_users (name, email, password_hash)
      VALUES ('Oakridge Bishopric', 'bishopric@oakridgeward.org', ${hash})
      ON CONFLICT (email) DO NOTHING
    `;
  }

  seeded = true;
}

export async function getUserByEmail(email: string): Promise<BishopricUser | null> {
  await ensureBishopricUser();

  const normalized = email.trim().toLowerCase();
  const rows = await sql`
    SELECT id::text, name, email, password_hash AS "passwordHash"
    FROM bishopric_users
    WHERE LOWER(email) = ${normalized}
    LIMIT 1
  `;

  return (rows[0] as unknown as BishopricUser) ?? null;
}
