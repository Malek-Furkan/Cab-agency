import { z } from "zod";
export const createBookingSchema = z.object({
 customerName:z.string().trim().min(2).max(100),
 customerPhone:z.string().trim().min(8).max(20),
 customerEmail:z.union([z.string().trim().email(),z.literal("")]).optional(),
 tripType:z.enum(["one-way","round-trip","local"]),
 pickup:z.string().trim().min(2).max(200),
 drop:z.string().trim().min(2).max(200),
 pickupDate:z.iso.datetime(),
 returnDate:z.iso.datetime().optional(),
 passengers:z.number().int().min(1).max(30).optional(),
 vehicleName:z.string().trim().max(120).optional(),
 notes:z.string().trim().max(1000).optional(),
});
export type CreateBookingInput=z.infer<typeof createBookingSchema>;