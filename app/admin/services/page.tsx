"use client";

import React, { useEffect, useState } from "react";
import { Scissors, Plus, Loader2, Edit, Trash2, GripVertical, Check, X } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

interface Service {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  price: number;
  category: string;
  isActive: boolean;
  sortOrder: number;
}

export default function ServicesManagerPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Service>>({});
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services");
      const data = await res.json();
      setServices(data.services || []);
    } catch (error) {
      toast.error("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openNew = () => {
    setEditForm({ name: "", category: "Haircuts", price: 30, duration: 30, isActive: true, sortOrder: services.length });
    setIsEditing(true);
  };

  const openEdit = (svc: Service) => {
    setEditForm(svc);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isUpdate = !!editForm.id;
      const method = isUpdate ? "PATCH" : "POST";
      
      const res = await fetch("/api/admin/services", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm)
      });
      
      const data = await res.json();
      if (data.success) {
        toast.success(isUpdate ? "Service updated" : "Service created");
        setIsEditing(false);
        fetchServices();
      } else {
        toast.error("Error saving service");
      }
    } catch (error) {
      toast.error("Catastrophic save failure");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if(!confirm(`Are you sure you want to delete ${name}? This cannot be undone.`)) return;

    try {
      const res = await fetch("/api/admin/services", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        toast.success("Service deleted");
        fetchServices();
      }
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const toggleActive = async (svc: Service) => {
    try {
      await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: svc.id, isActive: !svc.isActive })
      });
      fetchServices();
    } catch (error) {
      toast.error("Failed to toggle status");
    }
  };

  return (
    <div className="space-y-6 relative">
      <Toaster position="top-right" />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading text-white font-bold">Services</h1>
          <p className="text-text-secondary mt-1">Manage what you offer, right here.</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-gold text-bg font-bold rounded hover:bg-gold-light transition-colors">
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-border rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">{editForm.id ? "Edit Service" : "New Service"}</h2>
              <button title="Close" onClick={() => setIsEditing(false)} className="text-text-muted hover:text-white"><X className="w-6 h-6"/></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-sm text-text-muted mb-1 block">Service Name *</label>
                <input required type="text" value={editForm.name || ""} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Category *</label>
                  <select value={editForm.category || "Haircuts"} onChange={e => setEditForm({...editForm, category: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white">
                    <option value="Haircuts">Haircuts</option>
                    <option value="Beards">Beards</option>
                    <option value="Colour">Colour / Chemical</option>
                    <option value="Kids">Kids</option>
                    <option value="Addons">Addons</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Sort Order</label>
                  <input type="number" value={editForm.sortOrder || 0} onChange={e => setEditForm({...editForm, sortOrder: parseInt(e.target.value)})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Price ($) *</label>
                  <input required type="number" step="0.01" value={editForm.price || 0} onChange={e => setEditForm({...editForm, price: parseFloat(e.target.value)})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Duration (min) *</label>
                  <input required type="number" step="5" value={editForm.duration || 30} onChange={e => setEditForm({...editForm, duration: parseInt(e.target.value)})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
              </div>
              <div>
                <label className="text-sm text-text-muted mb-1 block">Description</label>
                <textarea value={editForm.description || ""} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white h-20" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="isActive" checked={editForm.isActive} onChange={e => setEditForm({...editForm, isActive: e.target.checked})} className="accent-gold w-4 h-4"/>
                <label htmlFor="isActive" className="text-white text-sm">Visible on Public Site</label>
              </div>
              
              <button disabled={saving} type="submit" className="w-full py-3 bg-gold text-bg font-bold rounded hover:bg-gold-light mt-4 flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Service"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* List */}
      <div className="bg-bg-card border border-border rounded-xl flex flex-col">
          {loading ? (
             <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
          ) : services.length === 0 ? (
             <div className="text-center py-12 text-text-muted border-dashed border-border rounded-lg">
               No services configured. Create one to populate your website.
             </div>
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-xl">
              <div className="grid grid-cols-12 gap-4 p-4 text-xs font-semibold text-text-muted uppercase bg-black/20 tracking-wider">
                <div className="col-span-1"></div>
                <div className="col-span-4">Service</div>
                <div className="col-span-2">Category</div>
                <div className="col-span-2">Price & Time</div>
                <div className="col-span-2 text-center">Status</div>
                <div className="col-span-1 text-right">Actions</div>
              </div>
              {services.map((svc) => (
                <div key={svc.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-bg/50 transition-colors">
                  <div className="col-span-1 flex justify-center text-text-muted cursor-move">
                    <GripVertical className="w-4 h-4 opacity-50 hover:opacity-100" />
                  </div>
                  <div className="col-span-4">
                    <p className="font-medium text-white">{svc.name}</p>
                    {svc.description && <p className="text-xs text-text-muted mt-0.5 truncate">{svc.description}</p>}
                  </div>
                  <div className="col-span-2 text-sm text-text-secondary">{svc.category}</div>
                  <div className="col-span-2">
                    <span className="text-gold font-medium">${svc.price.toFixed(2)}</span>
                    <span className="text-xs text-text-muted ml-2">{svc.duration}m</span>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <button 
                      onClick={() => toggleActive(svc)}
                      className={`px-3 py-1 text-xs rounded-full border transition-colors ${svc.isActive ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-gray-500/10 text-gray-400 border-gray-500/20"}`}
                    >
                      {svc.isActive ? "Active" : "Hidden"}
                    </button>
                  </div>
                  <div className="col-span-1 flex justify-end gap-2">
                    <button onClick={() => openEdit(svc)} className="p-1.5 text-text-muted hover:text-white transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(svc.id, svc.name)} className="p-1.5 text-text-muted hover:text-red-400 transition-colors" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
      </div>

    </div>
  );
}
