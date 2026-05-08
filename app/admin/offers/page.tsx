"use client";

import React, { useEffect, useState } from "react";
import { Tag, Plus, Loader2, Edit, Trash2, Check, X, Calendar } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

interface Offer {
  id: string;
  title: string;
  description: string;
  ctaText: string;
  isActive: boolean;
  expiresAt: string | null;
}

export default function OffersManagerPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Offer>>({});
  const [saving, setSaving] = useState(false);

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/offers");
      const data = await res.json();
      setOffers(data.offers || []);
    } catch (error) {
      toast.error("Failed to load offers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const openNew = () => {
    setEditForm({ title: "", description: "", ctaText: "Book Now", isActive: false });
    setIsEditing(true);
  };

  const openEdit = (offer: Offer) => {
    const form = { ...offer };
    if (form.expiresAt) {
      form.expiresAt = new Date(form.expiresAt).toISOString().slice(0, 16);
    }
    setEditForm(form);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isUpdate = !!editForm.id;
      const method = isUpdate ? "PATCH" : "POST";
      
      const payload = { ...editForm };
      if (!payload.expiresAt) payload.expiresAt = null;

      const res = await fetch("/api/admin/offers", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (data.success) {
        toast.success(isUpdate ? "Offer updated" : "Offer created");
        setIsEditing(false);
        fetchOffers();
      } else {
        toast.error("Error saving offer");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if(!confirm(`Delete "${title}"?`)) return;

    try {
      const res = await fetch("/api/admin/offers", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        toast.success("Offer deleted");
        fetchOffers();
      }
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const toggleActive = async (offer: Offer) => {
    try {
      if (!offer.isActive) {
        if(!confirm("Making this active will deactivate any currently active banner. Proceed?")) return;
      }

      await fetch("/api/admin/offers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: offer.id, isActive: !offer.isActive })
      });
      fetchOffers();
    } catch (error) {
      toast.error("Failed to toggle status");
    }
  };

  return (
    <div className="space-y-6 relative">
      <Toaster position="top-right" />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading text-white font-bold">Promotions & Offers</h1>
          <p className="text-text-secondary mt-1">Manage dynamic banners injected onto the homepage.</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-gold text-bg font-bold rounded hover:bg-gold-light transition-colors">
          <Plus className="w-5 h-5" />
          Create Promo
        </button>
      </div>

      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-border rounded-xl p-6 w-full max-w-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">{editForm.id ? "Edit Promotion" : "New Promotion"}</h2>
              <button title="Close" onClick={() => setIsEditing(false)} className="text-text-muted hover:text-white"><X className="w-6 h-6"/></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-sm text-text-muted mb-1 block">Offer Title *</label>
                <input required type="text" maxLength={40} placeholder="e.g. Back to School Special" value={editForm.title || ""} onChange={e => setEditForm({...editForm, title: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
              </div>
              
              <div>
                <label className="text-sm text-text-muted mb-1 block">Description *</label>
                <input required type="text" maxLength={80} placeholder="e.g. $5 off all Kids Cuts this week!" value={editForm.description || ""} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Button Text</label>
                  <input type="text" value={editForm.ctaText || "Book Now"} onChange={e => setEditForm({...editForm, ctaText: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1 block flex items-center gap-1"><Calendar className="w-3.5 h-3.5"/> Expires At</label>
                  <input type="datetime-local" value={editForm.expiresAt || ""} onChange={e => setEditForm({...editForm, expiresAt: e.target.value})} className="w-full bg-bg border border-border px-2 py-2 rounded text-white text-sm" />
                </div>
              </div>
              
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="isActive" checked={editForm.isActive} onChange={e => setEditForm({...editForm, isActive: e.target.checked})} className="accent-gold w-4 h-4"/>
                <label htmlFor="isActive" className="text-white text-sm">Set as Live Banner (Deactivates others)</label>
              </div>
              
              <button disabled={saving} type="submit" className="w-full py-3 bg-gold text-bg font-bold rounded hover:bg-gold-light mt-4 flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Promotion"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Offers Grid */}
      {loading ? (
        <div className="flex justify-center py-12 bg-bg-card border border-border rounded-xl"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
      ) : offers.length === 0 ? (
        <div className="text-center py-12 text-text-muted border-dashed border-border rounded-lg bg-bg-card">
          No promotions configured. Create one to drive urgent bookings.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className={`bg-bg-card border rounded-xl overflow-hidden shadow-lg transition-all ${offer.isActive ? "border-gold shadow-gold-md" : "border-border"}`}>
              {/* Banner Visual Preview */}
              <div className="bg-gold p-4 text-bg relative">
                {offer.isActive && <div className="absolute top-2 right-2 text-[10px] font-black uppercase tracking-wider bg-bg text-gold px-2 py-0.5 rounded-full">Live</div>}
                <div className="flex items-center gap-2 mb-1">
                  <Tag className="w-5 h-5 flex-shrink-0" />
                  <span className="font-bold whitespace-nowrap overflow-hidden text-ellipsis">{offer.title}</span>
                </div>
                <p className="text-sm font-medium mb-3 opacity-90 line-clamp-2">{offer.description}</p>
                <div className="inline-block bg-bg text-gold text-xs font-bold px-3 py-1.5 rounded">{offer.ctaText} →</div>
              </div>
              
              {/* Controls */}
              <div className="p-4 bg-bg border-t border-border flex items-center justify-between">
                <div>
                  <button 
                    onClick={() => toggleActive(offer)}
                    className={`px-3 py-1 text-xs rounded-full border transition-colors ${offer.isActive ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-gray-500/10 text-gray-400 border-gray-500/20 hover:border-white"}`}
                  >
                    {offer.isActive ? "Active on Site" : "Inactive"}
                  </button>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(offer)} className="p-1.5 text-text-muted hover:text-white transition-colors" title="Edit"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(offer.id, offer.title)} className="p-1.5 text-text-muted hover:text-red-400 transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
