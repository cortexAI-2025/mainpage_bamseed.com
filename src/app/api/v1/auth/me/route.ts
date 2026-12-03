import { NextResponse } from "next/server";
import { validateSession } from "@/lib/auth";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Token requis" }, { status: 401 });
  }

  const token = authHeader.slice(7);
  try {
    const user = await validateSession(token);
    if (!user) {
      return NextResponse.json({ error: "Session invalide ou expirée" }, { status: 401 });
    }
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json({ error: "Service indisponible" }, { status: 503 });
  }
}
