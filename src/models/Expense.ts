import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const expenseSchema = new Schema({
  category: { type: String, enum: ["fuel", "maintenance", "salary", "toll", "insurance", "permit", "other"], required: true },
  description: { type: String, required: true, trim: true, maxlength: 300 },
  amount: { type: Number, required: true, min: 0 },
  expenseDate: { type: Date, required: true },
  vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle" },
  recordedBy: { type: Schema.Types.ObjectId, ref: "User" },
  receiptUrl: String,
}, { timestamps: true });

export type ExpenseDocument = InferSchemaType<typeof expenseSchema>;
const Expense: Model<ExpenseDocument> = mongoose.models.Expense || mongoose.model<ExpenseDocument>("Expense", expenseSchema);
export default Expense;
