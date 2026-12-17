import mongoose,{Schema,type InferSchemaType,type Model} from "mongoose";
const bookingSchema=new Schema({
 bookingReference:{type:String,required:true,unique:true,index:true},customer:{type:Schema.Types.ObjectId,ref:"User"},
 customerName:{type:String,required:true,trim:true},customerPhone:{type:String,required:true,trim:true},customerEmail:{type:String,lowercase:true,trim:true},
 tripType:{type:String,enum:["one-way","round-trip","local"],required:true},pickup:{type:String,required:true,trim:true},drop:{type:String,required:true,trim:true},
 pickupDate:{type:Date,required:true},returnDate:Date,passengers:{type:Number,min:1,max:30},vehicleName:{type:String,trim:true},
 vehicle:{type:Schema.Types.ObjectId,ref:"Vehicle"},driver:{type:Schema.Types.ObjectId,ref:"User"},
 status:{type:String,enum:["pending","confirmed","assigned","ongoing","completed","cancelled"],default:"pending"},
 estimatedFare:{type:Number,min:0},finalFare:{type:Number,min:0},notes:{type:String,maxlength:1000},
 paymentStatus:{type:String,enum:["unpaid","partial","paid","refunded"],default:"unpaid"},source:{type:String,enum:["website","admin","phone","walk-in"],default:"website"}
},{timestamps:true});
bookingSchema.index({pickupDate:1,status:1});bookingSchema.index({customerPhone:1,createdAt:-1});bookingSchema.index({vehicle:1,pickupDate:1,status:1});bookingSchema.index({driver:1,pickupDate:1,status:1});
export type BookingDocument=InferSchemaType<typeof bookingSchema>;
const Booking:Model<BookingDocument>=mongoose.models.Booking||mongoose.model<BookingDocument>("Booking",bookingSchema);
export default Booking;