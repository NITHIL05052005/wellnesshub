import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import validator from 'validator'

const UserSchema = new mongoose.Schema({
  name: { type:String, required:true },
  email: { type:String, required:true, unique:true, lowercase:true, validate: [validator.isEmail, 'Invalid email'] },
  password: { type:String, required:true, minlength:6 },
  heightCm: Number,
  weightKg: Number,
  preferences: {
    goalType: { type:String, enum:['weight_loss','muscle_gain','maintenance'], default:'maintenance' },
    dailyCalorieTarget: { type:Number, default: 2000 },
    weeklyWorkoutTarget: { type:Number, default: 3 }
  }
}, { timestamps:true })

UserSchema.pre('save', async function(next){
  if(!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

UserSchema.methods.comparePassword = async function(candidate){
  return bcrypt.compare(candidate, this.password)
}

export default mongoose.model('User', UserSchema)
