import mongoose from 'mongoose';
const artworkSchema=new mongoose.Schema({title:{type:String,required:true,trim:true},description:{type:String,required:true},image:{type:String,required:true},artist:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},category:{type:String,default:'Other'},medium:{type:String,default:'Digital'},year:{type:Number,default:()=>new Date().getFullYear()},status:{type:String,enum:['pending','approved','rejected'],default:'pending'},rejectionReason:{type:String,default:''},likes:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],ratings:[{user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},value:{type:Number,min:1,max:5}}]},{timestamps:true});
artworkSchema.virtual('averageRating').get(function(){return this.ratings.length?this.ratings.reduce((a,r)=>a+r.value,0)/this.ratings.length:0;});
artworkSchema.set('toJSON',{virtuals:true});
export default mongoose.model('Artwork',artworkSchema);
