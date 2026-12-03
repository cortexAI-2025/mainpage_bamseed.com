import { NextResponse } from "next/server";

// Squelette — journaux agronomiques génériques
// Compatible BAMA GROW Light et Android

export async function GET() {
  return NextResponse.json({
    data: [],
    message: "Endpoint journaux prêt. Synchronisation web/mobile à activer.",
    commercialFeatures: "disabled",
  });
}
