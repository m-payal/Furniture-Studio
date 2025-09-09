"use client"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts"
import { useEffect, useState } from "react"

export default function TrendChart() {
  const [data, setData] = useState([])
  useEffect(()=>{
    fetch("/api/trends").then(r=>r.json()).then(setData)
  },[])

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopOpacity={0.5}/>
              <stop offset="100%" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="chairs" strokeWidth={2} fillOpacity={1} fill="url(#g1)" />
          <Area type="monotone" dataKey="sofas" strokeWidth={2} fillOpacity={1} fill="url(#g1)" />
          <Area type="monotone" dataKey="desks" strokeWidth={2} fillOpacity={1} fill="url(#g1)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
