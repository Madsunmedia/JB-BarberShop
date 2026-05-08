"use client";

import React, { useEffect, useState } from "react";
import { Loader2, PieChart as PieIcon, LineChart as LineIcon, Activity } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/analytics")
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error("Error loading analytics", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center items-center h-[60vh]"><Loader2 className="w-10 h-10 text-gold animate-spin" /></div>;
  if (!data) return <div className="text-red-400">Failed to load analytics data.</div>;

  const COLORS = ['#C9A84C', '#A88938', '#E6C665', '#8C7026', '#FFF4D4'];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">Analytics & Reports</h1>
        <p className="text-text-secondary mt-1">Review your shop's performance metrics over the last 30 days.</p>
      </div>

      {/* Revenue & Growth Chart */}
      <div className="bg-bg-card border border-border rounded-xl p-6">
        <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
          <LineIcon className="w-5 h-5 text-gold" /> Daily Revenue (30 Days)
        </h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.performanceData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#C9A84C" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#666" tick={{fill: '#666', fontSize: 12}} tickFormatter={(val) => val.split("-").slice(1).join("/")} />
              <YAxis stroke="#666" tick={{fill: '#666', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', color: '#fff', borderRadius: '8px' }}
                itemStyle={{ color: '#C9A84C' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#C9A84C" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Service Popularity Pie */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
           <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <PieIcon className="w-5 h-5 text-gold" /> Top Services Distribution
          </h2>
          <div className="h-[300px] w-full flex items-center justify-center">
            {data.topServices.length === 0 ? (
              <span className="text-text-muted">No data available yet.</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.topServices.slice(0, 5)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={2}
                    dataKey="value"
                    label={({name, percent}: any) => `${name?.substring(0,10)} (${((percent || 0) * 100).toFixed(0)}%)`}
                    labelLine={true}
                  >
                    {data.topServices.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Busy Hours Heatmap Analogue */}
        <div className="bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <Activity className="w-5 h-5 text-gold" /> Busiest Hours
          </h2>
          <div className="h-[300px] w-full">
            {data.busyHours.length === 0 ? (
              <div className="h-full flex items-center justify-center"><span className="text-text-muted">No data available yet.</span></div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.busyHours.slice(0, 8)} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" horizontal={true} vertical={false} />
                  <XAxis type="number" stroke="#666" tick={{fill: '#666', fontSize: 12}} />
                  <YAxis dataKey="time" type="category" stroke="#666" tick={{fill: '#fff', fontSize: 12}} width={70} />
                  <RechartsTooltip cursor={{fill: '#222'}} contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }} />
                  <Bar dataKey="count" fill="#C9A84C" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
