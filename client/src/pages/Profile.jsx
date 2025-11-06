import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Profile({ token }){
  const [profile,setProfile]=useState(null)
  const [msg,setMsg]=useState('')
  useEffect(()=>{ api('/api/profile','GET',null,token).then(setProfile) },[token])
  if(!profile) return null
  const save = async (e)=>{
    e.preventDefault()
    const updated = await api('/api/profile','PUT',profile,token)
    setProfile(updated); setMsg('Saved!')
    setTimeout(()=>setMsg(''),1500)
  }
  return (
    <div className="max-w-xl mx-auto px-4 py-6 card p-6">
      <h1 className="text-xl font-semibold mb-3">Profile</h1>
      <form className="space-y-3" onSubmit={save}>
        <Field label="Name" value={profile.name} onChange={v=>setProfile({...profile, name:v})} />
        <Field label="Email" value={profile.email} onChange={v=>setProfile({...profile, email:v})} />
        <Field label="Height (cm)" type="number" value={profile.heightCm||''} onChange={v=>setProfile({...profile, heightCm:Number(v)})} />
        <Field label="Weight (kg)" type="number" value={profile.weightKg||''} onChange={v=>setProfile({...profile, weightKg:Number(v)})} />
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-sm text-gray-600">Goal Type</span>
            <select className="w-full border rounded-xl px-3 py-2" value={profile.preferences?.goalType||'maintenance'} onChange={e=>setProfile({...profile, preferences:{...profile.preferences, goalType:e.target.value}})}>
              <option value="weight_loss">Weight loss</option>
              <option value="muscle_gain">Muscle gain</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </label>
          <Field label="Daily Calorie Target" type="number" value={profile.preferences?.dailyCalorieTarget||2000} onChange={v=>setProfile({...profile, preferences:{...profile.preferences, dailyCalorieTarget:Number(v)}})} />
        </div>
        <button className="btn btn-primary">Save</button>
        {msg && <span className="ml-3 text-green-600">{msg}</span>}
      </form>
    </div>
  )
}

function Field({ label, value, onChange, type='text' }){
  return <label className="block">
    <span className="text-sm text-gray-600">{label}</span>
    <input className="w-full border rounded-xl px-3 py-2" type={type} value={value} onChange={e=>onChange(e.target.value)} />
  </label>
}
