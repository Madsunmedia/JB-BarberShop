"use client";

import React, { useEffect, useState } from "react";
import { Search, Loader2, MessageSquare, StickyNote, Mail } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Client {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  notes: string | null;
  totalVisits: number;
  totalSpent: number;
  lastVisit: string | null;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/clients")
      .then(res => res.json())
      .then(data => {
        if (data.clients) setClients(data.clients);
      })
      .catch(() => toast.error("Failed to load clients"))
      .finally(() => setLoading(false));
  }, []);

  const filteredClients = clients.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.email?.toLowerCase().includes(q) ?? false)
    );
  });

  const handleSMS = (phone: string, name: string) => {
    const encoded = encodeURIComponent(phone);
    router.push(`/admin/sms-broadcast?phone=${encoded}&name=${encodeURIComponent(name)}`);
  };

  const handleEmail = (email: string, name: string) => {
    window.open(`mailto:${email}?subject=Message from JB Barbershop&body=Hi ${name},%0D%0A%0D%0A`, "_blank");
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading text-white font-bold">Clients CRM</h1>
          <p className="text-text-secondary mt-1">Manage your customer database and histories.</p>
        </div>
        <div className="text-text-muted text-sm">{clients.length} total clients</div>
      </div>

      {/* Search */}
      <div className="bg-bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name, phone or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-bg border border-border text-white text-sm rounded focus:border-gold focus:outline-none"
          />
        </div>
        {searchQuery && (
          <p className="text-text-muted text-sm whitespace-nowrap">
            {filteredClients.length} result{filteredClients.length !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      {/* Table */}
      <div className="bg-bg-card border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-black/20">
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Client info</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Activity</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Value</th>
              <th className="p-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gold">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                </td>
              </tr>
            ) : filteredClients.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-text-muted">
                  {searchQuery ? "No clients match your search." : "No clients in database."}
                </td>
              </tr>
            ) : (
              filteredClients.map((c) => (
                <tr key={c.id} className="hover:bg-bg/50 transition-colors">
                  <td className="p-4">
                    <div className="text-white font-medium flex items-center gap-2">
                      {c.name}
                      {c.notes && (
                        <span title={c.notes}>
                          <StickyNote className="w-3.5 h-3.5 text-gold" />
                        </span>
                      )}
                    </div>
                    <div className="text-text-secondary text-sm flex items-center gap-2 mt-1">
                      {c.phone}
                      {c.email && <span className="opacity-50">| {c.email}</span>}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-white text-sm">
                      <span className="text-text-muted mr-1">Visits:</span>{c.totalVisits}
                    </div>
                    <div className="text-text-secondary text-sm mt-1">
                      <span className="text-text-muted mr-1">Last:</span>
                      {c.lastVisit ? new Date(c.lastVisit).toISOString().split("T")[0] : "Never"}
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="text-gold font-medium">${c.totalSpent.toLocaleString()}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        title="Send SMS via Broadcast"
                        onClick={() => handleSMS(c.phone, c.name)}
                        className="p-1.5 rounded bg-bg border border-border text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/30 transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      {c.email && (
                        <button
                          title="Send Email"
                          onClick={() => handleEmail(c.email!, c.name)}
                          className="p-1.5 rounded bg-bg border border-border text-text-secondary hover:text-white hover:border-gold transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
