import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
const userSchema = new Schema({
 name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,unique:true,lowercase:true,trim:true},phone:{type:String,required:true,trim:true},
 passwordHash:{type:String,required:true,select:false},role:{type:String,enum:["admin","staff","driver","customer"],default:"customer",required:true},isActive:{type:Boolean,default:true},
 driverProfile:{licenseNumber:{type:String,trim:true},licenseExpiry:Date,aadhaarLast4:{type:String,trim:true, maxlength:4},address:{type:String,trim:true},emergencyContact:{type:String,trim:true},joinedAt:Date,notes:{type:String,trim:true,maxlength:1000}}
},{timestamps:true});
export type UserDocument=InferSchemaType<typeof userSchema>;
const User:Model<UserDocument>=mongoose.models.User||mongoose.model<UserDocument>("User",userSchema);
export default User;