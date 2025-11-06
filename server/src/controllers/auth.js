import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const tokenFor = (user)=> jwt.sign({ id:user._id }, process.env.JWT_SECRET, { expiresIn:'7d' })

export const register = async (req,res)=>{
  try{
    const user = await User.create(req.body)
    res.status(201).json({ token: tokenFor(user), user: { id:user._id, name:user.name, email:user.email } })
  }catch(e){
    res.status(400).json({ message: e.message })
  }
}

export const login = async (req,res)=>{
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if(!user) return res.status(400).json({ message:'Invalid credentials' })
  const ok = await user.comparePassword(password)
  if(!ok) return res.status(400).json({ message:'Invalid credentials' })
  res.json({ token: tokenFor(user), user: { id:user._id, name:user.name, email:user.email } })
}
