import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { createSession, hashPassword, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  if (process.env.COMMERCIAL_FEATURES === "enabled") {
    // Même en mode commercial, l'auth reste indépendante
  }

  const body = await request.json().catch(() => ({}));
  const { email, password } = body as { email?: string; password?: string };

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email et mot de passe requis" },
      { status: 400 }
    );
  }

  try {
    const users = await query<{
      id: string;
      email: string;
      password_hash: string;
      role: string;
      is_active: boolean;
    }>(
      `SELECT id, email, password_hash, role, is_active FROM users WHERE email = $1`,
      [email.toLowerCase().trim()]
    );

    if (users.length === 0) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    const user = users[0];
    if (!user.is_active) {
      return NextResponse.json({ error: "Compte désactivé" }, { status: 403 });
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ error: "Identifiants invalides" }, { status: 401 });
    }

    const userAgent = request.headers.get("user-agent") || undefined;
    const session = await createSession(user.id, userAgent);

    return NextResponse.json({
      token: session.token,
      expiresAt: session.expiresAt.toISOString(),
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      commercialFeatures: process.env.COMMERCIAL_FEATURES || "disabled",
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Service temporairement indisponible" },
      { status: 503 }
    );
  }
}
