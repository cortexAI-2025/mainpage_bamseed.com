import { NextResponse } from "next/server";
import { varieties } from "@/lib/varieties";

export async function GET() {
  const publicData = varieties.map((v) => ({
    product_id: v.product_id,
    name: v.name,
    slug: v.slug,
    type: v.type,
    status: v.status,
    file: v.file,
    scene: v.scene,
  }));

  return NextResponse.json({
    count: publicData.length,
    source: "historical-catalogue-2017",
    data: publicData,
  });
}
