import { NextRequest,NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-session";
import Booking from "@/models/Booking";
const updateSchema=z.object({status:z.enum(["pending","confirmed","assigned","ongoing","completed","cancelled"])});
export async function GET(){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 try{await connectToDatabase();const bookings=await Booking.find().sort({createdAt:-1}).limit(250).lean();return NextResponse.json({bookings});}
 catch{return NextResponse.json({message:"Could not load bookings"},{status:503});}
}
export async function PATCH(request:NextRequest){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 const body=await request.json();const parsed=z.object({id:z.string(),...updateSchema.shape}).safeParse(body);
 if(!parsed.success||!mongoose.isValidObjectId(parsed.data?.id||""))return NextResponse.json({message:"Invalid booking update"},{status:400});
 try{await connectToDatabase();const booking=await Booking.findByIdAndUpdate(parsed.data.id,{status:parsed.data.status},{new:true,runValidators:true});if(!booking)return NextResponse.json({message:"Booking not found"},{status:404});return NextResponse.json({booking});}
 catch{return NextResponse.json({message:"Could not update booking"},{status:500});}
}
