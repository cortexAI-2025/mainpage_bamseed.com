import { NextResponse } from "next/server";

// Squelette — authentification commune web + APK
// À connecter à PostgreSQL + provider d'identité

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  // Placeholder : validation à implémenter
  if (!body.email) {
    return NextResponse.json(
      { error: "Email requis", commercialFeatures: "disabled" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    status: "pending",
    message: "Authentification commune à connecter (session web + token APK)",
    commercialFeatures: "disabled",
  });
}
