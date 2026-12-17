import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import Payment from "@/models/Payment";
export async function GET(){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 try{await connectToDatabase();const payments=await Payment.find().populate("booking","bookingReference customerName").sort({createdAt:-1}).limit(250).lean();return NextResponse.json({payments});}
 catch{return NextResponse.json({message:"Could not load payments"},{status:503});}
}
