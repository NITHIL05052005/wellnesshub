import mongoose from 'mongoose'

const WorkoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  type: { type:String, enum:['running','cycling','strength','yoga','swimming','walking','other'], required:true },
  durationMin: { type:Number, required:true },
  distanceKm: { type:Number, default:0 },
  calories: { type:Number, required:true },
  date: { type: Date, default: Date.now }
}, { timestamps:true })

export default mongoose.model('Workout', WorkoutSchema)
