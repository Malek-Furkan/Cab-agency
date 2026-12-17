import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import User from "@/models/User";
export async function GET(){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 try{await connectToDatabase();const people=await User.find({role:{$in:["driver","customer","staff"]}}).select("name email phone role isActive createdAt").sort({createdAt:-1}).lean();return NextResponse.json({people});}
 catch{return NextResponse.json({message:"Could not load people"},{status:503});}
}
