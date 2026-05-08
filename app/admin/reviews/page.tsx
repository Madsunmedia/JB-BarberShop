"use client";

import React, { useEffect, useState } from "react";
import { Star, Send, Loader2, MessageSquare } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function ReviewsManagerPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  
  const [clients, setClients] = useState<any[]>([]);
  const [loadingClients, setLoadingClients] = useState(true);
  const [sendingId, setSendingId] = useState<string | null>(null);

  useEffect(() => {
    // 1. Fetch public reviews for reading
    fetch("/api/reviews")
      .then(res => res.json())
      .then(data => setReviews(data.reviews || []))
      .catch(err => console.error("Error loading reviews", err))
      .finally(() => setLoadingReviews(false));

    // 2. Fetch clients to send requests to 
    fetch("/api/admin/clients")
      .then(res => res.json())
      .then(data => {
        // Only show top 15 recent clients to avoid cluttering the screen 
        // who have visited at least once
        const validClients = (data.clients || []).filter((c: any) => c.totalVisits > 0).slice(0, 15);
        setClients(validClients);
      })
      .catch(err => console.error("Error loading clients", err))
      .finally(() => setLoadingClients(false));
  }, []);

  const handleSendRequest = async (clientId: string, clientName: string, clientPhone: string) => {
    setSendingId(clientId);
    try {
      const res = await fetch("/api/admin/reviews/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clientId, clientName, clientPhone })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Review request SMS sent to ${clientName}!`);
      } else {
        toast.error(data.error || "Failed to send request.");
      }
    } catch (e) {
      toast.error("An error occurred");
    } finally {
      setSendingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <Toaster position="top-right" />
      <div>
        <h1 className="text-3xl font-heading text-white font-bold">Reviews Manager</h1>
        <p className="text-text-secondary mt-1">Monitor Google reviews and request new ones from recent clients via SMS.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Request Reviews Table */}
        <div className="bg-bg-card border border-border rounded-xl p-6 flex flex-col h-[600px]">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <MessageSquare className="w-5 h-5 text-gold" /> Request New Reviews
          </h2>
          <p className="text-sm text-text-muted mb-4">Click below to send an automated SMS asking recent clients for a Google Review.</p>
          
          <div className="flex-1 overflow-y-auto pr-2">
            {loadingClients ? (
               <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-gold" /></div>
            ) : clients.length === 0 ? (
               <div className="text-center py-12 text-text-muted text-sm border-2 border-dashed border-border rounded-lg">
                 No recent clients found.
               </div>
            ) : (
              <div className="space-y-3">
                {clients.map((client) => (
                  <div key={client.id} className="flex items-center justify-between p-3 border border-border rounded-lg bg-bg">
                    <div>
                      <p className="text-white font-medium text-sm">{client.name}</p>
                      <p className="text-text-muted text-xs">Visits: {client.totalVisits} • Last: {client.lastVisit ? new Date(client.lastVisit).toLocaleDateString() : 'N/A'}</p>
                    </div>
                    <button
                      onClick={() => handleSendRequest(client.id, client.name, client.phone)}
                      disabled={sendingId === client.id}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-blue-600 rounded hover:bg-blue-500 transition-colors disabled:opacity-50"
                    >
                      {sendingId === client.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                      Send SMS
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Google Reviews Feed */}
        <div className="bg-bg-card border border-border rounded-xl p-6 flex flex-col h-[600px]">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white mb-6">
            <Star className="w-5 h-5 text-yellow-500" /> Recent Google Reviews
          </h2>

          <div className="flex-1 overflow-y-auto pr-2">
            {loadingReviews ? (
               <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-gold" /></div>
            ) : reviews.length === 0 ? (
               <div className="text-center py-12 text-text-muted text-sm border-2 border-dashed border-border rounded-lg">
                 No reviews found. Google API might be missing.
               </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="border border-border rounded-lg p-4 bg-bg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                         {r.profile_photo_url && (
                           <img src={r.profile_photo_url} alt={r.author_name} className="w-6 h-6 rounded-full" />
                         )}
                         <span className="text-sm font-bold text-white">{r.author_name}</span>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className={`w-3.5 h-3.5 ${idx < r.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-600"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{r.text}</p>
                    <div className="text-xs text-text-muted mt-2 capitalize">{r.relative_time_description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
