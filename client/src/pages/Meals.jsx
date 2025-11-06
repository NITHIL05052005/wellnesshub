import { useEffect, useState } from 'react'
import { api } from '../api'

export default function Meals({ token }){
  const [list,setList]=useState([])
  const [form,setForm]=useState({ name:'Meal', calories:500, protein:20, carbs:60, fat:15 })
  const load = ()=> api('/api/meals','GET',null,token).then(setList)
  useEffect(load, [token])
  const add = async (e)=>{ e.preventDefault(); await api('/api/meals','POST',form,token); setForm({...form}); load() }
  const remove = async (id)=>{ await api('/api/meals/'+id,'DELETE',null,token); load() }
  const todayCalories = list.reduce((s,m)=> s + m.calories, 0)

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Log Meal</h2>
        <form className="space-y-3" onSubmit={add}>
          <Text label="Name" value={form.name} onChange={v=>setForm({...form, name:v})} />
          <Number label="Calories" value={form.calories} onChange={v=>setForm({...form, calories:v})} />
          <div className="grid grid-cols-3 gap-2">
            <Number label="Protein (g)" value={form.protein} onChange={v=>setForm({...form, protein:v})} />
            <Number label="Carbs (g)" value={form.carbs} onChange={v=>setForm({...form, carbs:v})} />
            <Number label="Fat (g)" value={form.fat} onChange={v=>setForm({...form, fat:v})} />
          </div>
          <button className="btn btn-primary w-full">Save</button>
        </form>
      </div>
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold mb-3">Today&apos;s Meals</h2>
          <span className="text-sm text-gray-600">Total: {todayCalories} kcal</span>
        </div>
        <ul className="space-y-2">
          {list.map(m=> (
            <li key={m._id} className="flex items-center gap-3 justify-between border p-2 rounded-xl">
              <div>
                <p className="font-medium">{m.name} • {m.calories} kcal</p>
                <p className="text-sm text-gray-600">P{m.protein} C{m.carbs} F{m.fat}</p>
              </div>
              <button className="text-red-600" onClick={()=>remove(m._id)}>Delete</button>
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
function Text({ label, value, onChange }){
  return <label className="block">
    <span className="text-sm text-gray-600">{label}</span>
    <input className="w-full border rounded-xl px-3 py-2" value={value} onChange={e=>onChange(e.target.value)} />
  </label>
}
