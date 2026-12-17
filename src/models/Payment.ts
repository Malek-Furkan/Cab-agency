import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const paymentSchema = new Schema({
  booking: { type: Schema.Types.ObjectId, ref: "Booking", required: true, index: true },
  amount: { type: Number, required: true, min: 0 },
  method: { type: String, enum: ["cash", "upi", "card", "bank-transfer", "online"], required: true },
  status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
  transactionReference: { type: String, trim: true },
  paidAt: Date,
}, { timestamps: true });

export type PaymentDocument = InferSchemaType<typeof paymentSchema>;
const Payment: Model<PaymentDocument> = mongoose.models.Payment || mongoose.model<PaymentDocument>("Payment", paymentSchema);
export default Payment;
