// File: app/api/health/route.ts
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  const result = await db.$queryRaw`SELECT 1 as ok`
  return NextResponse.json({ ok: true, result })
}   