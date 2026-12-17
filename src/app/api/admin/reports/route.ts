import {NextResponse} from "next/server";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import Booking from "@/models/Booking";
import Payment from "@/models/Payment";
import Expense from "@/models/Expense";
export async function GET(){if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Unauthorized"},{status:401});try{await connectToDatabase();const now=new Date();const start=new Date(now.getFullYear(),now.getMonth()-5,1);const [monthlyBookings,monthlyRevenue,monthlyExpenses,statusBreakdown,topRoutes]=await Promise.all([
Booking.aggregate([{$match:{createdAt:{$gte:start}}},{$group:{_id:{$dateToString:{format:"%Y-%m",date:"$createdAt"}},count:{$sum:1}}},{$sort:{_id:1}}]),
Payment.aggregate([{$match:{status:"paid",paidAt:{$gte:start}}},{$group:{_id:{$dateToString:{format:"%Y-%m",date:"$paidAt"}},amount:{$sum:"$amount"}}},{$sort:{_id:1}}]),
Expense.aggregate([{$match:{expenseDate:{$gte:start}}},{$group:{_id:{$dateToString:{format:"%Y-%m",date:"$expenseDate"}},amount:{$sum:"$amount"}}},{$sort:{_id:1}}]),
Booking.aggregate([{$group:{_id:"$status",count:{$sum:1}}},{$sort:{count:-1}}]),
Booking.aggregate([{$group:{_id:{pickup:"$pickup",drop:"$drop"},count:{$sum:1},revenue:{$sum:{$ifNull:["$finalFare","$estimatedFare"]}}}},{$sort:{count:-1}},{$limit:8}])
]);return NextResponse.json({monthlyBookings,monthlyRevenue,monthlyExpenses,statusBreakdown,topRoutes});}catch{return NextResponse.json({message:"Could not generate reports"},{status:503});}}