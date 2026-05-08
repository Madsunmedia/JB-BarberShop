"use client";

import React, { useEffect, useState } from "react";
import { Search, Filter, Plus, CheckCircle2, XCircle, MoreVertical, Loader2 } from "lucide-react";
import toast, { Toaster } from 'react-hot-toast';

interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceName: string;
  servicePrice: number;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/appointments?status=${filterStatus}`);
      const data = await res.json();
      if (data.appointments) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error("Failed to load:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [filterStatus]);

  const filteredAppointments = appointments.filter((apt) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return apt.customerName.toLowerCase().includes(q) || apt.customerPhone.includes(q);
  });

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    if (!confirm(`Are you sure you want to mark this appointment as ${newStatus}?`)) return;

    try {
      const res = await fetch(`/api/admin/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Marked as ${newStatus}`);
        loadAppointments();
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      toast.error("Error updating status");
    }
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading text-white font-bold">Appointments</h1>
          <p className="text-text-secondary mt-1">Manage all upcoming and past bookings.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gold text-bg font-bold rounded hover:bg-gold-light transition-colors">
          <Plus className="w-5 h-5" />
          Add Walk-in
        </button>
      </div>

      {/* Filters Container */}
      <div className="bg-bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-bg border border-border text-white text-sm rounded focus:border-gold focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-text-muted" />
          <select 
            className="bg-bg border border-border text-white text-sm rounded px-3 py-2 focus:border-gold focus:outline-none w-full sm:w-auto"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-bg-card border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-black/20">
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Date & Time</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Client</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Service</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gold">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                </td>
              </tr>
            ) : filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-text-muted">
                  No appointments found.
                </td>
              </tr>
            ) : (filteredAppointments.map((apt) => (
              <tr key={apt.id} className="hover:bg-bg/50 transition-colors">
                <td className="p-4 whitespace-nowrap">
                  <div className="text-white font-medium">{new Date(apt.appointmentDate).toISOString().split('T')[0]}</div>
                  <div className="text-text-secondary text-sm">{apt.appointmentTime}</div>
                </td>
                <td className="p-4">
                  <div className="text-white font-medium">{apt.customerName}</div>
                  <div className="text-text-secondary text-sm">{apt.customerPhone}</div>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <div className="text-white">{apt.serviceName}</div>
                  <div className="text-gold text-sm font-medium">${apt.servicePrice}</div>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${
                    apt.status === "confirmed" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                    apt.status === "completed" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                    "bg-red-500/10 text-red-400 border-red-500/20"
                  }`}>
                    {apt.status}
                  </span>
                </td>
                <td className="p-4 whitespace-nowrap text-right">
                  <div className="flex justify-end gap-2">
                    {apt.status === "confirmed" && (
                      <>
                        <button 
                          title="Mark Complete"
                          onClick={() => handleUpdateStatus(apt.id, "completed")}
                          className="p-1.5 rounded bg-bg border border-border text-green-400 hover:bg-green-400/10 hover:border-green-400/30 transition-colors"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                        <button 
                          title="Cancel"
                          onClick={() => handleUpdateStatus(apt.id, "cancelled")}
                          className="p-1.5 rounded bg-bg border border-border text-red-400 hover:bg-red-400/10 hover:border-red-400/30 transition-colors"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            )))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
