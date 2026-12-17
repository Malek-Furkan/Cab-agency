import {NextRequest,NextResponse} from "next/server";
import {z} from "zod";
import mongoose from "mongoose";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import Expense from "@/models/Expense";
const schema=z.object({category:z.enum(["fuel","maintenance","salary","toll","insurance","permit","other"]),description:z.string().trim().min(3).max(300),amount:z.coerce.number().positive(),expenseDate:z.coerce.date(),vehicleId:z.string().optional(),receiptUrl:z.string().url().optional()});
export async function GET(){if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});try{await connectToDatabase();const expenses=await Expense.find().populate("vehicle","registrationNumber make model").sort({expenseDate:-1}).limit(500).lean();return NextResponse.json({expenses});}catch{return NextResponse.json({message:"Could not load expenses"},{status:503});}}
export async function POST(request:NextRequest){if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});const p=schema.safeParse(await request.json());if(!p.success||p.data?.vehicleId&&!mongoose.isValidObjectId(p.data.vehicleId))return NextResponse.json({message:"Invalid expense details"},{status:400});try{await connectToDatabase();const {vehicleId,...d}=p.data;const expense=await Expense.create({...d,vehicle:vehicleId||undefined});return NextResponse.json({expense},{status:201});}catch{return NextResponse.json({message:"Could not record expense"},{status:500});}}
