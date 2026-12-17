import mongoose from "mongoose";
import {hash} from "bcryptjs";
import {connectToDatabase} from "../src/lib/mongodb";
import User from "../src/models/User";
import Vehicle from "../src/models/Vehicle";
import Booking from "../src/models/Booking";
import Payment from "../src/models/Payment";
import Expense from "../src/models/Expense";

const cars=[
 {registrationNumber:"GJ01AB1234",make:"Maruti Suzuki",model:"Swift Dzire",category:"sedan",seats:4,fuelType:"cng",perKmRate:12,status:"available",imageUrl:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&q=85"},
 {registrationNumber:"GJ01CD5678",make:"Hyundai",model:"Aura",category:"sedan",seats:4,fuelType:"petrol",perKmRate:13,status:"available",imageUrl:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&q=85"},
 {registrationNumber:"GJ01EF9012",make:"Kia",model:"Carens",category:"suv",seats:6,fuelType:"diesel",perKmRate:18,status:"assigned",imageUrl:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000&q=85"},
 {registrationNumber:"GJ01GH3456",make:"Toyota",model:"Innova Crysta",category:"suv",seats:7,fuelType:"diesel",perKmRate:21,status:"available",imageUrl:"https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1000&q=85"},
 {registrationNumber:"GJ01JK7890",make:"Mercedes-Benz",model:"E-Class",category:"luxury",seats:4,fuelType:"diesel",perKmRate:35,status:"maintenance",imageUrl:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&q=85"} ,
 {registrationNumber:"GJ01LM1122",make:"Honda",model:"City",category:"sedan",seats:4,fuelType:"petrol",perKmRate:16,status:"available",imageUrl:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000&q=85"},
 {registrationNumber:"GJ01MN2233",make:"Hyundai",model:"Verna",category:"sedan",seats:4,fuelType:"petrol",perKmRate:16,status:"available",imageUrl:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&q=85"},
 {registrationNumber:"GJ01OP3344",make:"Maruti Suzuki",model:"Ertiga",category:"suv",seats:6,fuelType:"cng",perKmRate:17,status:"available",imageUrl:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000&q=85"},
 {registrationNumber:"GJ01QR4455",make:"Toyota",model:"Innova Hycross",category:"suv",seats:7,fuelType:"hybrid",perKmRate:25,status:"available",imageUrl:"https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1000&q=85"},
 {registrationNumber:"GJ01ST5566",make:"Mahindra",model:"XUV700",category:"suv",seats:6,fuelType:"diesel",perKmRate:24,status:"available",imageUrl:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&q=85"},
 {registrationNumber:"GJ01UV6677",make:"Tata",model:"Nexon",category:"suv",seats:5,fuelType:"petrol",perKmRate:15,status:"available",imageUrl:"https://images.unsplash.com/photo-1542362567-b07e54358753?w=1000&q=85"},
 {registrationNumber:"GJ01WX7788",make:"Force",model:"Tempo Traveller",category:"tempo",seats:12,fuelType:"diesel",perKmRate:28,status:"available",imageUrl:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1000&q=85"},
 {registrationNumber:"GJ01YZ8899",make:"Toyota",model:"Fortuner",category:"luxury",seats:6,fuelType:"diesel",perKmRate:32,status:"available",imageUrl:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1000&q=85"}
] as const;
async function main(){
 if(!process.env.MONGODB_URI)throw new Error("Set MONGODB_URI in .env.local before running the seed script.");
 await connectToDatabase();
 const passwordHash=await hash("DemoDriver@123",12);
 const people=[
  {name:"Aarav Patel",email:"aarav.driver@example.com",phone:"+91 98765 10001",role:"driver"},
  {name:"Rohan Shah",email:"rohan.driver@example.com",phone:"+91 98765 10002",role:"driver"},
  {name:"Imran Khan",email:"imran.driver@example.com",phone:"+91 98765 10003",role:"driver"},
  {name:"Priya Mehta",email:"priya.customer@example.com",phone:"+91 98765 20001",role:"customer"},
  {name:"Kunal Desai",email:"kunal.customer@example.com",phone:"+91 98765 20002",role:"customer"},
  {name:"Neha Joshi",email:"neha.customer@example.com",phone:"+91 98765 20003",role:"customer"},
  {name:"Dev Shah",email:"dev.customer@example.com",phone:"+91 98765 20004",role:"customer"}
 ];
 for(const person of people)await User.updateOne({email:person.email},{$set:{...person,passwordHash,isActive:true}},{upsert:true});
 const drivers=await User.find({role:"driver",email:/\.driver@example\.com$/});
 const customers=await User.find({role:"customer",email:/\.customer@example\.com$/});
 for(const car of cars)await Vehicle.updateOne({registrationNumber:car.registrationNumber},{$set:car as never},{upsert:true});
 const vehicles=await Vehicle.find({registrationNumber:{$in:cars.map(c=>c.registrationNumber)}});
 const now=Date.now();
 const trips=[
  {bookingReference:"DEMO-RW-1001",customerName:"Priya Mehta",customerPhone:"+91 98765 20001",customerEmail:"priya.customer@example.com",tripType:"one-way",pickup:"Ahmedabad Airport",drop:"Satellite, Ahmedabad",pickupDate:new Date(now+86400000),status:"pending",estimatedFare:850,customer:customers[0]?._id},
  {bookingReference:"DEMO-RW-1002",customerName:"Kunal Desai",customerPhone:"+91 98765 20002",customerEmail:"kunal.customer@example.com",tripType:"round-trip",pickup:"Ahmedabad",drop:"Vadodara",pickupDate:new Date(now+2*86400000),status:"confirmed",estimatedFare:3200,customer:customers[1]?._id,vehicle:vehicles[0]?._id,driver:drivers[0]?._id},
  {bookingReference:"DEMO-RW-1003",customerName:"Neha Joshi",customerPhone:"+91 98765 20003",customerEmail:"neha.customer@example.com",tripType:"one-way",pickup:"Dholka",drop:"Ahmedabad Railway Station",pickupDate:new Date(now+3*86400000),status:"assigned",estimatedFare:1100,customer:customers[2]?._id,vehicle:vehicles[2]?._id,driver:drivers[1]?._id},
  {bookingReference:"DEMO-RW-1004",customerName:"Dev Shah",customerPhone:"+91 98765 20004",customerEmail:"dev.customer@example.com",tripType:"local",pickup:"Prahlad Nagar",drop:"Science City",pickupDate:new Date(now-86400000),status:"completed",estimatedFare:650,finalFare:700,customer:customers[3]?._id,vehicle:vehicles[3]?._id,driver:drivers[2]?._id}
 ];
 for(const trip of trips){const booking=await Booking.findOneAndUpdate({bookingReference:trip.bookingReference},{$set:trip as never},{upsert:true,new:true});if(trip.status==="completed")await Payment.updateOne({transactionReference:"DEMO-PAY-1004"},{$set:{booking:booking._id,amount:700,method:"upi",status:"paid",transactionReference:"DEMO-PAY-1004",paidAt:new Date(now-86400000)}},{upsert:true});}
 await Expense.updateOne({description:"Monthly vehicle servicing - demo"},{$set:{category:"maintenance",description:"Monthly vehicle servicing - demo",amount:4500,expenseDate:new Date(now-4*86400000),vehicle:vehicles[3]?._id}},{upsert:true});
 await Expense.updateOne({description:"Fuel expense - demo"},{$set:{category:"fuel",description:"Fuel expense - demo",amount:2800,expenseDate:new Date(now-2*86400000),vehicle:vehicles[0]?._id}},{upsert:true});
 console.log("Demo data seeded: 13 vehicles, 3 drivers, 4 customers, 4 bookings, 1 payment, 2 expenses.");
 console.log("Demo driver password (for future driver auth): DemoDriver@123");
 await mongoose.disconnect();
}
main().catch(async error=>{console.error(error);await mongoose.disconnect();process.exit(1);});
