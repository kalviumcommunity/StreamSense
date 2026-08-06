import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
        <p className="mb-2 text-sm font-medium text-slate-700">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const EngagementTrendChart = ({ data }) => {
  return (
    <div className="panel flex h-full flex-col p-6">
      <h3 className="mb-6 text-lg font-semibold text-slate-900">Engagement Trends</h3>
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorViewers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4ea8ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#4ea8ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorWatchTime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8ca7ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8ca7ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              tickLine={false} 
              axisLine={false} 
              dy={10} 
            />
            <YAxis 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              tickLine={false} 
              axisLine={false} 
              dx={-10} 
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(78,168,255,0.1)', strokeWidth: 1, strokeDasharray: '3 3' }} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
            <Area type="monotone" dataKey="viewers" name="Viewers (M)" stroke="#4ea8ff" strokeWidth={3} fillOpacity={1} fill="url(#colorViewers)" />
            <Area type="monotone" dataKey="watchTime" name="Watch Time (B hrs)" stroke="#8ca7ff" strokeWidth={3} fillOpacity={1} fill="url(#colorWatchTime)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EngagementTrendChart;
