import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { createBookingSchema } from "@/lib/validations/booking";
import Booking from "@/models/Booking";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = createBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check the booking details.", errors: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const data = parsed.data;
    if (new Date(data.pickupDate).getTime() < Date.now() - 60_000) {
      return NextResponse.json({ message: "Pickup date must be in the future." }, { status: 400 });
    }

    await connectToDatabase();
    const bookingReference = `RW-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;

    const booking = await Booking.create({
      ...data,
      customerEmail: data.customerEmail || undefined,
      pickupDate: new Date(data.pickupDate),
      bookingReference,
      status: "pending",
    });

    return NextResponse.json({
      message: "Your ride request has been received.",
      booking: {
        reference: booking.bookingReference,
        status: booking.status,
        pickupDate: booking.pickupDate,
      },
    }, { status: 201 });
  } catch (error) {
    console.error("Create booking failed:", error);
    return NextResponse.json({ message: "Unable to submit your booking right now." }, { status: 500 });
  }
}
