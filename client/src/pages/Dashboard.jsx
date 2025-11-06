import { useEffect, useState } from 'react'
import { api } from '../api'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function Dashboard({ token }){
  const [data, setData] = useState([])
  useEffect(()=>{ api('/api/stats/weekly','GET',null,token).then(setData) }, [token])

  const chartData = {
    labels: data.map(d=>d.label),
    datasets: [
      { label:'Calories In', data: data.map(d=>d.caloriesIn), tension:.3 },
      { label:'Calories Out', data: data.map(d=>d.caloriesOut), tension:.3 },
    ]
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="card p-4">
        <h2 className="font-semibold mb-3">Weekly Calories</h2>
        <Line data={chartData} />
      </div>
      <Tips />
    </div>
  )
}

function Tips(){
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {[
        ['Hydration','Aim 2–3 litres of water daily.'],
        ['Sleep','7–8 hours of quality sleep boosts recovery.'],
        ['Consistency','Small daily wins beat occasional extremes.'],
      ].map(([t,s])=> (
        <div key={t} className="card p-4">
          <h3 className="font-semibold">{t}</h3>
          <p className="text-sm text-gray-600">{s}</p>
        </div>
      ))}
    </div>
  )
}
