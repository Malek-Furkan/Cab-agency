import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const vehicleSchema = new Schema({
  registrationNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
  make: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  category: { type: String, enum: ["hatchback", "sedan", "suv", "luxury", "tempo"], required: true },
  seats: { type: Number, required: true, min: 1, max: 30 },
  fuelType: { type: String, enum: ["petrol", "diesel", "cng", "electric", "hybrid"], required: true },
  perKmRate: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ["available", "assigned", "maintenance", "inactive"], default: "available" },
  imageUrl: { type: String, default: "" },
  insuranceExpiry: Date,
  permitExpiry: Date,
}, { timestamps: true });

export type VehicleDocument = InferSchemaType<typeof vehicleSchema>;
const Vehicle: Model<VehicleDocument> = mongoose.models.Vehicle || mongoose.model<VehicleDocument>("Vehicle", vehicleSchema);
export default Vehicle;
