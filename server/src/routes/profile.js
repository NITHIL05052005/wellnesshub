import { Router } from 'express'
import auth from '../middleware/auth.js'
import User from '../models/User.js'
const r = Router()
r.use(auth)

r.get('/', async (req,res)=> res.json(req.user))

r.put('/', async (req,res)=>{
  const updated = await User.findByIdAndUpdate(req.user._id, req.body, { new:true }).select('-password')
  res.json(updated)
})

export default r
