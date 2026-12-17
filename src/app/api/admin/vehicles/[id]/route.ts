import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-session";
import Vehicle from "@/models/Vehicle";
import Booking from "@/models/Booking";

const schema=z.object({
  registrationNumber:z.string().trim().min(4).max(20),
  make:z.string().trim().min(2).max(40),
  model:z.string().trim().min(1).max(40),
  category:z.enum(["hatchback","sedan","suv","luxury","tempo"]),
  seats:z.coerce.number().int().min(1).max(30),
  fuelType:z.enum(["petrol","diesel","cng","electric","hybrid"]),
  perKmRate:z.coerce.number().min(0),
  status:z.enum(["available","assigned","maintenance","inactive"]),
  imageUrl:z.union([z.string().url(),z.literal("")]).optional(),
});
type Context={params:Promise<{id:string}>};
export async function PATCH(request:NextRequest,{params}:Context){
  if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
  const {id}=await params;if(!mongoose.isValidObjectId(id))return NextResponse.json({message:"Invalid vehicle id"},{status:400});
  const parsed=schema.partial().safeParse(await request.json());if(!parsed.success)return NextResponse.json({message:"Invalid vehicle details"},{status:400});
  try{await connectToDatabase();const vehicle=await Vehicle.findByIdAndUpdate(id,parsed.data,{new:true,runValidators:true});if(!vehicle)return NextResponse.json({message:"Vehicle not found"},{status:404});return NextResponse.json({vehicle});}
  catch{return NextResponse.json({message:"Could not update vehicle"},{status:500});}
}
export async function DELETE(_request:NextRequest,{params}:Context){
  if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
  const {id}=await params;if(!mongoose.isValidObjectId(id))return NextResponse.json({message:"Invalid vehicle id"},{status:400});
  try{await connectToDatabase();const activeBooking=await Booking.exists({vehicle:id,status:{$in:["confirmed","assigned","ongoing"]}});if(activeBooking)return NextResponse.json({message:"This vehicle is assigned to an active booking. Reassign or complete the trip before deleting it."},{status:409});const vehicle=await Vehicle.findByIdAndDelete(id);if(!vehicle)return NextResponse.json({message:"Vehicle not found"},{status:404});return NextResponse.json({message:"Vehicle deleted"});}
  catch{return NextResponse.json({message:"Could not delete vehicle"},{status:500});}
}
