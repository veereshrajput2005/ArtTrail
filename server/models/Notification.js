import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},message:{type:String,required:true},artwork:{type:mongoose.Schema.Types.ObjectId,ref:'Artwork'},read:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model('Notification',schema);
