import mongoose from 'mongoose'

const GoalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  kind: { type:String, enum:['steps','workouts_per_week','calorie_intake','weight'], required:true },
  target: { type:Number, required:true },
  period: { type:String, enum:['daily','weekly','monthly'], default:'weekly' },
  current: { type:Number, default:0 },
  unit: { type:String, default:'' },
  due: { type:Date }
}, { timestamps:true })

export default mongoose.model('Goal', GoalSchema)
