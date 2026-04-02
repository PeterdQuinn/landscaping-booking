import { NextRequest, NextResponse } from "next/server";

// In-memory store for demo purposes
const bookings: any[] = [];

export async function GET() {
  return NextResponse.json({ bookings, total: bookings.length });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const booking = {
      id: `BK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);

    return NextResponse.json(
      { success: true, booking },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
