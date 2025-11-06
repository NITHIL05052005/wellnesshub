import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Workouts from './pages/Workouts.jsx'
import Meals from './pages/Meals.jsx'
import Goals from './pages/Goals.jsx'
import Profile from './pages/Profile.jsx'
import { useState, useEffect } from 'react'

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'))
  useEffect(()=>{
    if(token) localStorage.setItem('token', token); else localStorage.removeItem('token')
  }, [token])

  const signout = ()=> setToken(null)

  return (
    <div>
      <nav className="sticky top-0 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex gap-4 items-center">
          <Link to="/" className="font-bold">Wellness<span className="text-blue-600">Pro</span></Link>
          <div className="ml-auto flex gap-3">
            {token ? (
              <>
                <NavLink to="/" label="Dashboard" />
                <NavLink to="/workouts" label="Workouts" />
                <NavLink to="/meals" label="Nutrition" />
                <NavLink to="/goals" label="Goals" />
                <NavLink to="/profile" label="Profile" />
                <button className="btn btn-muted" onClick={signout}>Sign out</button>
              </>
            ):(
              <>
                <NavLink to="/login" label="Login" />
                <NavLink to="/register" label="Register" />
              </>
            )}
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={ token ? <Dashboard token={token} /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/register" element={<Register setToken={setToken} />} />
        <Route path="/workouts" element={ token ? <Workouts token={token} /> : <Navigate to="/login" />} />
        <Route path="/meals" element={ token ? <Meals token={token} /> : <Navigate to="/login" />} />
        <Route path="/goals" element={ token ? <Goals token={token} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={ token ? <Profile token={token} /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  )
}

function NavLink({ to, label }){
  return <Link to={to} className="px-3 py-2 rounded-xl hover:bg-gray-100">{label}</Link>
}
