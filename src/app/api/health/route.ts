import { NextResponse } from "next/server"

/**
 * Health check endpoint
 * Returns the status of the API server
 */
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      message: "Neural Vogue API is running",
      timestamp: new Date().toISOString(),
      version: "1.0.0",
    },
    { status: 200 },
  )
}
