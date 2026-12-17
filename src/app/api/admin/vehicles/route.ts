import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectToDatabase } from "@/lib/mongodb";
import { isAdminAuthenticated } from "@/lib/admin-session";
import Vehicle from "@/models/Vehicle";

const schema=z.object({
  registrationNumber:z.string().trim().min(4).max(20),
  make:z.string().trim().min(2).max(40),
  model:z.string().trim().min(1).max(40),
  category:z.enum(["hatchback","sedan","suv","luxury","tempo"]),
  seats:z.coerce.number().int().min(1).max(30),
  fuelType:z.enum(["petrol","diesel","cng","electric","hybrid"]),
  perKmRate:z.coerce.number().min(0),
  status:z.enum(["available","assigned","maintenance","inactive"]).default("available"),
  imageUrl:z.union([z.string().url(),z.literal("")]).optional(),
});
export async function GET(){
  if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
  try{await connectToDatabase();const vehicles=await Vehicle.find().sort({createdAt:-1}).lean();return NextResponse.json({vehicles});}
  catch{return NextResponse.json({message:"Could not load vehicles"},{status:503});}
}
export async function POST(request:NextRequest){
  if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
  const parsed=schema.safeParse(await request.json());
  if(!parsed.success)return NextResponse.json({message:"Invalid vehicle details",errors:parsed.error.flatten().fieldErrors},{status:400});
  try{await connectToDatabase();const vehicle=await Vehicle.create(parsed.data);return NextResponse.json({vehicle},{status:201});}
  catch(error){const duplicate=!!error&&typeof error==="object"&&"code" in error&&error.code===11000;return NextResponse.json({message:duplicate?"Registration number already exists":"Could not create vehicle"},{status:duplicate?409:500});}
}
