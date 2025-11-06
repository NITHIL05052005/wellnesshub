import { Router } from 'express'
import auth from '../middleware/auth.js'
import Workout from '../models/Workout.js'
import Meal from '../models/Meal.js'

const r = Router()
r.use(auth)

r.get('/weekly', async (req,res)=>{
  const since = new Date()
  since.setDate(since.getDate()-6)
  const workouts = await Workout.find({ user:req.user._id, date: { $gte: since } })
  const meals = await Meal.find({ user:req.user._id, date: { $gte: since } })

  const days = [...Array(7)].map((_,i)=>{
    const d = new Date(since); d.setDate(since.getDate()+i)
    const key = d.toISOString().slice(0,10)
    return { key, label: d.toLocaleDateString('en-IN', { weekday:'short' }), caloriesIn:0, caloriesOut:0, workouts:0 }
  })

  const byKey = Object.fromentries ? Object.fromentries(days.map(d=>[d.key,d])) : (()=>{
    const m = {}; 
    days.forEach(d=>m[d.key]=d); 
    return m
  })()

  workouts.forEach(w=>{
    const k = new Date(w.date).toISOString().slice(0,10)
    if(byKey[k]){ byKey[k].caloriesOut += w.calories; byKey[k].workouts += 1 }
  })
  meals.forEach(m=>{
    const k = new Date(m.date).toISOString().slice(0,10)
    if(byKey[k]) byKey[k].caloriesIn += m.calories
  })

  res.json(days)
})

export default r
