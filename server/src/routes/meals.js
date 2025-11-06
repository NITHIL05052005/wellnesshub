import { Router } from 'express'
import Meal from '../models/Meal.js'
import auth from '../middleware/auth.js'
const r = Router()
r.use(auth)
r.get('/', async (req,res)=>{
  const list = await Meal.find({ user:req.user._id }).sort({ date:-1 })
  res.json(list)
})
r.post('/', async (req,res)=>{
  const item = await Meal.create({ ...req.body, user:req.user._id })
  res.status(201).json(item)
})
r.put('/:id', async (req,res)=>{
  const item = await Meal.findOneAndUpdate({ _id:req.params.id, user:req.user._id }, req.body, { new:true })
  res.json(item)
})
r.delete('/:id', async (req,res)=>{
  await Meal.findOneAndDelete({ _id:req.params.id, user:req.user._id })
  res.json({ ok:true })
})
export default r
