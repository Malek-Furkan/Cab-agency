import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import Booking from "@/models/Booking";
import Vehicle from "@/models/Vehicle";
import User from "@/models/User";
import Payment from "@/models/Payment";
import Expense from "@/models/Expense";
export async function GET(){
 if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});
 try{
  await connectToDatabase();
  const start=new Date();start.setDate(1);start.setHours(0,0,0,0);
  const [totalBookings,pendingBookings,activeVehicles,drivers,customers,paid,expenses,recentBookings]=await Promise.all([
   Booking.countDocuments(),Booking.countDocuments({status:"pending"}),Vehicle.countDocuments({status:"available"}),User.countDocuments({role:"driver",isActive:true}),User.countDocuments({role:"customer"}),Payment.aggregate([{$match:{status:"paid",createdAt:{$gte:start}}},{$group:{_id:null,total:{$sum:"$amount"}}}]),Expense.aggregate([{$match:{expenseDate:{$gte:start}}},{$group:{_id:null,total:{$sum:"$amount"}}}]),Booking.find().sort({createdAt:-1}).limit(6).lean()
  ]);
  return NextResponse.json({stats:{totalBookings,pendingBookings,activeVehicles,drivers,customers,revenue:paid[0]?.total||0,expenses:expenses[0]?.total||0},recentBookings});
 }catch{return NextResponse.json({message:"Could not load dashboard data"},{status:503});}
}
