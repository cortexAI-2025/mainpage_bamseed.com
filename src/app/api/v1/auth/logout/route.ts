import { NextResponse } from "next/server";
import { revokeSession } from "@/lib/auth";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Token requis" }, { status: 401 });
  }

  const token = authHeader.slice(7);
  try {
    await revokeSession(token);
    return NextResponse.json({ status: "revoked" });
  } catch {
    return NextResponse.json({ error: "Erreur de révocation" }, { status: 500 });
  }
}
