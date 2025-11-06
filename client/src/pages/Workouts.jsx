import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Workouts({ token }){
  const [list,setList]=useState([])
  const [form,setForm]=useState({ type:'running', durationMin:30, distanceKm:0, calories:200 })
  const load = ()=> api('/api/workouts','GET',null,token).then(setList)
  useEffect(load, [token])
  const add = async (e)=>{ e.preventDefault(); await api('/api/workouts','POST',form,token); setForm({...form}); load() }
  const remove = async (id)=>{ await api('/api/workouts/'+id,'DELETE',null,token); load() }
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Log Workout</h2>
        <form className="space-y-3" onSubmit={add}>
          <Select value={form.type} onChange={e=>setForm({...form, type:e.target.value})} options={['running','cycling','strength','yoga','swimming','walking','other']} />
          <Number label="Duration (min)" value={form.durationMin} onChange={v=>setForm({...form, durationMin:v})} />
          <Number label="Distance (km)" value={form.distanceKm} onChange={v=>setForm({...form, distanceKm:v})} />
          <Number label="Calories burned" value={form.calories} onChange={v=>setForm({...form, calories:v})} />
          <button className="btn btn-primary w-full">Save</button>
        </form>
      </div>
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Recent Workouts</h2>
        <ul className="space-y-2">
          {list.map(w=> (
            <li key={w._id} className="flex items-center gap-3 justify-between border p-2 rounded-xl">
              <div>
                <p className="font-medium capitalize">{w.type} • {w.durationMin}m</p>
                <p className="text-sm text-gray-600">Distance {w.distanceKm} km • {w.calories} kcal</p>
              </div>
              <button className="text-red-600" onClick={()=>remove(w._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Number({ label, value, onChange }){
  return <label className="block">
    <span className="text-sm text-gray-600">{label}</span>
    <input type="number" className="w-full border rounded-xl px-3 py-2" value={value} onChange={e=>onChange(Number(e.target.value))} />
  </label>
}
function Select({ value, onChange, options }){
  return <label className="block">
    <span className="text-sm text-gray-600">Type</span>
    <select className="w-full border rounded-xl px-3 py-2" value={value} onChange={onChange}>
      {options.map(o=> <option key={o} value={o}>{o}</option>)}
    </select>
  </label>
}
