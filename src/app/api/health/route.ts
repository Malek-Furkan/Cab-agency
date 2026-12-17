import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectToDatabase();
    return NextResponse.json({
      status: "ok",
      service: "cab-agency-api",
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        status: "error",
        service: "cab-agency-api",
        database: "disconnected",
        message: "Check the MONGODB_URI environment variable.",
      },
      { status: 503 },
    );
  }
}
