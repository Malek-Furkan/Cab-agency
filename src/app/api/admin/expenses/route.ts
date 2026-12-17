import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import Expense from "@/models/Expense";
export async function GET(){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 try{await connectToDatabase();const expenses=await Expense.find().populate("vehicle","registrationNumber make model").sort({expenseDate:-1}).limit(250).lean();return NextResponse.json({expenses});}
 catch{return NextResponse.json({message:"Could not load expenses"},{status:503});}
}
