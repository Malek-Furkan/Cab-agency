import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";
export async function GET(){try{await connectToDatabase();const vehicles=await Vehicle.find({status:"available"}).select("make model category seats fuelType perKmRate imageUrl status registrationNumber").sort({make:1,model:1}).lean();return NextResponse.json({vehicles,source:"database"});}catch{return NextResponse.json({vehicles:[],source:"unavailable",message:"Live fleet availability is temporarily unavailable."},{status:503});}}