import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export default async function auth(req,res,next){
  try{
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null
    if(!token) return res.status(401).json({ message:'Not authorized' })
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.id).select('-password')
    if(!user) return res.status(401).json({ message:'User not found' })
    req.user = user
    next()
  }catch(e){
    res.status(401).json({ message:'Invalid token' })
  }
}
