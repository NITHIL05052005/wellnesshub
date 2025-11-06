import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import mongoose from 'mongoose'

import authRoutes from './routes/auth.js'
import workoutRoutes from './routes/workouts.js'
import mealRoutes from './routes/meals.js'
import goalRoutes from './routes/goals.js'
import profileRoutes from './routes/profile.js'
import statsRoutes from './routes/stats.js'

const app = express()
const PORT = process.env.PORT || 8080
const ORIGIN = process.env.CLIENT_ORIGIN || '*'
app.use(cors({ origin: ORIGIN, credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req,res)=> res.json({ status:'ok', message:'Health & Wellness API' }))

app.use('/api/auth', authRoutes)
app.use('/api/workouts', workoutRoutes)
app.use('/api/meals', mealRoutes)
app.use('/api/goals', goalRoutes)
app.use('/api/profile', profileRoutes)
app.use('/api/stats', statsRoutes)

mongoose.connect(process.env.MONGO_URI).then(()=>{
  console.log('MongoDB connected')
  app.listen(PORT, ()=> console.log('Server listening on', PORT))
}).catch(e=>{
  console.error('Mongo connection error', e.message)
  process.exit(1)
})
