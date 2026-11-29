import mongoose from 'mongoose';
export default async function connectDB(){
  if(!process.env.MONGO_URI){console.warn('MONGO_URI missing. API will run without persistence.');return;}
  try{await mongoose.connect(process.env.MONGO_URI);console.log('MongoDB connected');}
  catch(e){console.error('MongoDB connection failed:',e.message);}
}
