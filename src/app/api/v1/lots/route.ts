import { NextResponse } from "next/server";

// Squelette — lots (traçabilité)
// Compatible BAMA GROW Light et Android

export async function GET() {
  return NextResponse.json({
    data: [],
    message: "Endpoint lots prêt. Données à connecter au backend PostgreSQL.",
    commercialFeatures: "disabled",
  });
}

export async function POST() {
  return NextResponse.json(
    { error: "Création de lot désactivée (fondation)" },
    { status: 403 }
  );
}
