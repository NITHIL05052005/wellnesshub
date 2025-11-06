import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Goals({ token }){
  const [list,setList]=useState([])
  const [form,setForm]=useState({ kind:'workouts_per_week', target:3, period:'weekly', unit:'sessions' })
  const load = ()=> api('/api/goals','GET',null,token).then(setList)
  useEffect(load, [token])
  const add = async (e)=>{ e.preventDefault(); await api('/api/goals','POST',form,token); setForm({...form}); load() }
  const remove = async (id)=>{ await api('/api/goals/'+id,'DELETE',null,token); load() }
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Create Goal</h2>
        <form className="space-y-3" onSubmit={add}>
          <label className="block">
            <span className="text-sm text-gray-600">Type</span>
            <select className="w-full border rounded-xl px-3 py-2" value={form.kind} onChange={e=>setForm({...form, kind:e.target.value})}>
              <option value="workouts_per_week">Workouts per week</option>
              <option value="calorie_intake">Daily calorie intake</option>
              <option value="steps">Daily steps</option>
              <option value="weight">Target weight</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">Target</span>
            <input type="number" className="w-full border rounded-xl px-3 py-2" value={form.target} onChange={e=>setForm({...form, target:Number(e.target.value)})} />
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">Period</span>
            <select className="w-full border rounded-xl px-3 py-2" value={form.period} onChange={e=>setForm({...form, period:e.target.value})}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-gray-600">Unit</span>
            <input className="w-full border rounded-xl px-3 py-2" value={form.unit} onChange={e=>setForm({...form, unit:e.target.value})} />
          </label>
          <button className="btn btn-primary w-full">Save</button>
        </form>
      </div>
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Your Goals</h2>
        <ul className="space-y-2">
          {list.map(g=> (
            <li key={g._id} className="flex items-center gap-3 justify-between border p-2 rounded-xl">
              <div>
                <p className="font-medium capitalize">{g.kind.replaceAll('_',' ')} • {g.target} {g.unit}</p>
                <p className="text-sm text-gray-600">{g.period}</p>
              </div>
              <button className="text-red-600" onClick={()=>remove(g._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
