"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Users, Calendar, DollarSign, Star, Plus, MessageSquare, PlayCircle, Loader2 } from "lucide-react";

interface DashboardData {
  metrics: {
    todayBookings: number;
    weeklyRevenue: number;
    totalClients: number;
    averageRating: number;
  };
  timeline: Array<{
    id: string;
    customerName: string;
    appointmentTime: string;
    serviceName: string;
    status: string;
  }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard")
      .then(res => res.json())
      .then((json) => setData(json))
      .catch(err => console.error("Failed to load dashboard:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-gold">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  if (!data) {
    return <div className="text-red-400">Error loading dashboard data.</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">Dashboard Overview</h1>
        <p className="text-text-secondary mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-bg-card border border-border p-6 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-text-muted text-sm font-medium mb-1">Today's Bookings</p>
            <h3 className="text-3xl font-bold text-white">{data.metrics.todayBookings}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-gold" />
          </div>
        </div>
        
        <div className="bg-bg-card border border-border p-6 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-text-muted text-sm font-medium mb-1">Weekly Revenue</p>
            <h3 className="text-3xl font-bold text-white">${data.metrics.weeklyRevenue.toLocaleString()}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-green-400" />
          </div>
        </div>

        <div className="bg-bg-card border border-border p-6 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-text-muted text-sm font-medium mb-1">Total Clients</p>
            <h3 className="text-3xl font-bold text-white">{data.metrics.totalClients}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-400" />
          </div>
        </div>

        <div className="bg-bg-card border border-border p-6 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-text-muted text-sm font-medium mb-1">Google Rating</p>
            <h3 className="text-3xl font-bold text-white">{data.metrics.averageRating.toFixed(1)}</h3>
          </div>
          <div className="w-10 h-10 rounded-lg bg-yellow-400/10 flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2 bg-bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Today's Schedule</h2>
          
          {data.timeline.length > 0 ? (
            <div className="space-y-6">
              {data.timeline.map((booking, i) => (
                <div key={booking.id} className="relative pl-6">
                  {/* Timeline vertical line */}
                  {i !== data.timeline.length - 1 && (
                    <div className="absolute left-2 top-6 bottom-[-24px] w-0.5 bg-border"></div>
                  )}
                  {/* Timeline bullet */}
                  <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-bg-card ${booking.status === "completed" ? "bg-green-500" : booking.status === "cancelled" ? "bg-red-500" : "bg-gold"}`}></div>
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white font-medium text-lg">{booking.customerName}</p>
                      <p className="text-text-secondary text-sm">{booking.serviceName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-bold">{booking.appointmentTime}</p>
                      <span className="text-xs text-text-muted capitalize">
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed border-border rounded-lg text-text-muted">
              No appointments scheduled for today.
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-bg-card border border-border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link 
              href="/admin/appointments?add=true" 
              className="flex items-center gap-3 w-full p-4 rounded-lg bg-bg border border-border hover:border-gold hover:text-gold transition-colors text-left"
            >
              <div className="bg-gold/10 p-2 rounded-md"><Plus className="w-5 h-5 text-gold" /></div>
              <span className="font-medium text-white group-hover:text-gold">Add Walk-in Booking</span>
            </Link>

            <Link 
              href="/admin/sms" 
              className="flex items-center gap-3 w-full p-4 rounded-lg bg-bg border border-border hover:border-blue-500 transition-colors text-left"
            >
              <div className="bg-blue-500/10 p-2 rounded-md"><MessageSquare className="w-5 h-5 text-blue-500" /></div>
              <span className="font-medium text-white">Send Broadcast SMS</span>
            </Link>

            <Link 
              href="/admin/reviews" 
              className="flex items-center gap-3 w-full p-4 rounded-lg bg-bg border border-border hover:border-yellow-500 transition-colors text-left"
            >
              <div className="bg-yellow-500/10 p-2 rounded-md"><Star className="w-5 h-5 text-yellow-500" /></div>
              <span className="font-medium text-white">View All Reviews</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
