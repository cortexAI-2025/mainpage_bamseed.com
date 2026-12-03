import { NextResponse } from "next/server";
import { varieties } from "@/lib/varieties";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "bamaseed-api",
    version: "v1",
    commercialFeatures: "disabled",
    timestamp: new Date().toISOString(),
  });
}
