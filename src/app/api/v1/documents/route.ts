import { NextResponse } from "next/server";

// Squelette — documents et photographies
// Compatible BAMA GROW Light et Android

export async function GET() {
  return NextResponse.json({
    data: [],
    message: "Endpoint documents prêt. Stockage médias à connecter.",
    commercialFeatures: "disabled",
  });
}
