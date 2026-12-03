import crypto from "crypto";
import { query, withTransaction } from "./db";

const SESSION_TTL = parseInt(process.env.SESSION_TTL || "2592000", 10); // 30 jours

export interface AuthUser {
  id: string;
  email: string;
  role: "user" | "admin";
  is_active: boolean;
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export async function createSession(
  userId: string,
  userAgent?: string,
  ip?: string
): Promise<{ token: string; expiresAt: Date }> {
  const token = generateToken();
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL * 1000);

  await query(
    `INSERT INTO sessions (user_id, token_hash, expires_at, user_agent, ip_address)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, tokenHash, expiresAt, userAgent || null, ip || null]
  );

  return { token, expiresAt };
}

export async function validateSession(token: string): Promise<AuthUser | null> {
  const tokenHash = hashToken(token);
  const rows = await query<AuthUser & { session_id: string }>(
    `SELECT u.id, u.email, u.role, u.is_active, s.id as session_id
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1
       AND s.expires_at > NOW()
       AND s.revoked_at IS NULL
       AND u.is_active = true`,
    [tokenHash]
  );
  if (rows.length === 0) return null;
  const { session_id, ...user } = rows[0];
  return user;
}

export async function revokeSession(token: string): Promise<void> {
  const tokenHash = hashToken(token);
  await query(
    `UPDATE sessions SET revoked_at = NOW() WHERE token_hash = $1 AND revoked_at IS NULL`,
    [tokenHash]
  );
}

export async function revokeAllUserSessions(userId: string): Promise<void> {
  await query(
    `UPDATE sessions SET revoked_at = NOW() WHERE user_id = $1 AND revoked_at IS NULL`,
    [userId]
  );
}

export async function hashPassword(password: string): Promise<string> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, "bamaseed-salt", 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey.toString("hex"));
    });
  });
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  const derived = await hashPassword(password);
  return crypto.timingSafeEqual(Buffer.from(derived), Buffer.from(hash));
}
