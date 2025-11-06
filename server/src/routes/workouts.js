import { Router } from 'express'
import Workout from '../models/Workout.js'
import auth from '../middleware/auth.js'
const r = Router()

r.use(auth)
r.get('/', async (req,res)=>{
  const list = await Workout.find({ user:req.user._id }).sort({ date:-1 })
  res.json(list)
})
r.post('/', async (req,res)=>{
  const item = await Workout.create({ ...req.body, user:req.user._id })
  res.status(201).json(item)
})
r.put('/:id', async (req,res)=>{
  const item = await Workout.findOneAndUpdate({ _id:req.params.id, user:req.user._id }, req.body, { new:true })
  res.json(item)
})
r.delete('/:id', async (req,res)=>{
  await Workout.findOneAndDelete({ _id:req.params.id, user:req.user._id })
  res.json({ ok:true })
})

export default r
