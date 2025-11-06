import { useState } from 'react'
import { api } from '../api'

export default function Login({ setToken }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = async (e)=>{
    e.preventDefault()
    try{
      const r = await api('/api/auth/login','POST',{ email, password })
      setToken(r.token)
    }catch(err){ setError(err.message) }
  }
  return (
    <AuthCard title="Welcome back" onSubmit={submit} error={error}>
      <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-primary w-full">Login</button>
    </AuthCard>
  )
}

function AuthCard({ children, title, onSubmit, error }){
  return (
    <div className="max-w-md mx-auto mt-16 card p-6">
      <h1 className="text-xl font-semibold">{title}</h1>
      <form className="mt-4 space-y-3" onSubmit={onSubmit}>
        {children}
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <style>{`.input{ @apply w-full border rounded-xl px-3 py-2 }`}</style>
    </div>
  )
}
