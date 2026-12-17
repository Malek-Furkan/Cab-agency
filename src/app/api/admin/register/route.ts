import {NextRequest,NextResponse} from "next/server";
import {hash} from "bcryptjs";
import {z} from "zod";
import {connectToDatabase} from "@/lib/mongodb";
import {isAdminAuthenticated} from "@/lib/admin-session";
import User from "@/models/User";
const schema=z.object({name:z.string().trim().min(2).max(100),email:z.string().email(),phone:z.string().min(8).max(20),password:z.string().min(12).max(100)});
export async function POST(request:NextRequest){if(!(await isAdminAuthenticated()))return NextResponse.json({message:"Only a signed-in administrator can register another admin."},{status:401});const p=schema.safeParse(await request.json());if(!p.success)return NextResponse.json({message:"Use a valid email and a password with at least 12 characters."},{status:400});try{await connectToDatabase();const d=p.data;const user=await User.create({name:d.name,email:d.email.toLowerCase(),phone:d.phone,role:"admin",passwordHash:await hash(d.password,12),isActive:true});return NextResponse.json({message:"Administrator account created.",admin:{id:user._id,name:user.name,email:user.email}},{status:201});}catch(e){const duplicate=!!e&&typeof e==="object"&&"code" in e&&e.code===11000;return NextResponse.json({message:duplicate?"This email is already registered.":"Could not register administrator."},{status:duplicate?409:500});}}