import { useState } from 'react'
import { api } from '../api'

export default function Register({ setToken }){
  const [name,setName]=useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = async (e)=>{
    e.preventDefault()
    try{
      const r = await api('/api/auth/register','POST',{ name, email, password })
      setToken(r.token)
    }catch(err){ setError(err.message) }
  }
  return (
    <div className="max-w-md mx-auto mt-16 card p-6">
      <h1 className="text-xl font-semibold">Create account</h1>
      <form className="mt-4 space-y-3" onSubmit={submit}>
        <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn btn-primary w-full">Register</button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <style>{`.input{ @apply w-full border rounded-xl px-3 py-2 }`}</style>
    </div>
  )
}
