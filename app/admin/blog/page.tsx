"use client";

import React, { useEffect, useState } from "react";
import { FileText, Plus, Loader2, Edit, Trash2, Check, X, Code } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  metaDesc: string;
  content: string;
  category: string;
  coverImage: string | null;
  isPublished: boolean;
  publishedAt: string | null;
}

export default function BlogCMSPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<BlogPost>>({});
  const [saving, setSaving] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blog");
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const openNew = () => {
    setEditForm({ 
      title: "", 
      slug: "", 
      metaDesc: "", 
      content: "", 
      category: "Grooming Guide", 
      isPublished: false,
      coverImage: "/gallery-5.jpg" // Default fallback visual
    });
    setIsEditing(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditForm(post);
    setIsEditing(true);
  };

  const generateSlug = (title: string) => {
    if (!editForm.id) {
       setEditForm(prev => ({
         ...prev, 
         title, 
         slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') 
       }));
    } else {
       setEditForm(prev => ({ ...prev, title }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isUpdate = !!editForm.id;
      const method = isUpdate ? "PATCH" : "POST";
      
      const res = await fetch("/api/admin/blog", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm)
      });
      
      const data = await res.json();
      if (data.success) {
        toast.success(isUpdate ? "Post updated" : "Post created");
        setIsEditing(false);
        fetchPosts();
      } else {
        toast.error("Error saving post");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if(!confirm(`Delete article "${title}"?`)) return;

    try {
      const res = await fetch("/api/admin/blog", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        toast.success("Article deleted");
        fetchPosts();
      }
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="space-y-6 relative">
      <Toaster position="top-right" />
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading text-white font-bold">Blog Manager</h1>
          <p className="text-text-secondary mt-1">Write, edit, and publish SEO content arrays.</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-4 py-2 bg-gold text-bg font-bold rounded hover:bg-gold-light transition-colors">
          <Plus className="w-5 h-5" />
          Write Article
        </button>
      </div>

      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-border rounded-xl p-6 w-full max-w-4xl max-h-[95vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FileText className="text-gold w-5 h-5" /> 
                {editForm.id ? "Edit Article" : "New Article"}
              </h2>
              <button title="Close" onClick={() => setIsEditing(false)} className="text-text-muted hover:text-white"><X className="w-6 h-6"/></button>
            </div>
            
            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Article Title *</label>
                  <input required type="text" value={editForm.title || ""} onChange={e => generateSlug(e.target.value)} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1 block">URL Slug *</label>
                  <input required type="text" value={editForm.slug || ""} onChange={e => setEditForm({...editForm, slug: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
              </div>

              <div>
                <label className="text-sm text-text-muted mb-1 block">Meta Description (SEO) *</label>
                <textarea required maxLength={160} rows={2} value={editForm.metaDesc || ""} onChange={e => setEditForm({...editForm, metaDesc: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white text-sm" />
                <p className="text-xs text-text-muted text-right mt-1">{(editForm.metaDesc || "").length} / 160 characters</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border pb-4">
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Category</label>
                  <select value={editForm.category || "Grooming Guide"} onChange={e => setEditForm({...editForm, category: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white">
                    <option value="Grooming Guide">Grooming Guide</option>
                    <option value="News">News</option>
                    <option value="Style Trends">Style Trends</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-text-muted mb-1 block">Cover Image Path</label>
                  <input type="text" placeholder="/gallery-X.jpg" value={editForm.coverImage || ""} onChange={e => setEditForm({...editForm, coverImage: e.target.value})} className="w-full bg-bg border border-border px-3 py-2 rounded text-white" />
                </div>
              </div>

              <div>
                <label className="text-sm text-text-muted mb-1 block flex items-center gap-1"><Code className="w-4 h-4"/> Content (Raw HTML / MD Support)</label>
                <textarea required rows={12} value={editForm.content || ""} onChange={e => setEditForm({...editForm, content: e.target.value})} className="w-full bg-bg border border-border px-3 py-3 rounded text-white font-mono text-sm leading-relaxed" placeholder="<h2>Your subheading</h2><p>Your paragraph text...</p>" />
              </div>
              
              <div className="flex items-center gap-2 pt-2 bg-black/20 p-4 border border-border rounded">
                <input type="checkbox" id="isPublished" checked={editForm.isPublished || false} onChange={e => setEditForm({...editForm, isPublished: e.target.checked})} className="accent-gold w-4 h-4"/>
                <label htmlFor="isPublished" className="text-white text-sm font-bold">Publish to Live Site</label>
              </div>
              
              <div className="flex justify-end pt-4">
                <button disabled={saving} type="submit" className="px-8 py-3 bg-gold text-bg font-bold rounded hover:bg-gold-light flex items-center gap-2">
                  {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grid List */}
      <div className="bg-bg-card border border-border rounded-xl flex flex-col">
          {loading ? (
             <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
          ) : posts.length === 0 ? (
             <div className="text-center py-12 text-text-muted border-dashed border-border rounded-lg">
               No blog posts written yet. Start your SEO engine!
             </div>
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-xl">
              <div className="grid grid-cols-12 gap-4 p-4 text-xs font-semibold text-text-muted uppercase bg-black/20 tracking-wider">
                <div className="col-span-5">Article</div>
                <div className="col-span-3">Category</div>
                <div className="col-span-2 text-center">Status</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>
              {posts.map((post) => (
                <div key={post.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-bg/50 transition-colors">
                  <div className="col-span-5">
                    <p className="font-bold text-white truncate">{post.title}</p>
                    <p className="text-xs text-text-muted mt-0.5 truncate">/blog/{post.slug}</p>
                  </div>
                  <div className="col-span-3 text-sm text-text-secondary">{post.category}</div>
                  <div className="col-span-2 flex justify-center">
                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded-full ${post.isPublished ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}>
                      {post.isPublished ? 'Live' : 'Draft'}
                    </span>
                  </div>
                  <div className="col-span-2 flex justify-end gap-2">
                    <button onClick={() => openEdit(post)} className="p-1.5 text-text-muted hover:text-white transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(post.id, post.title)} className="p-1.5 text-text-muted hover:text-red-400 transition-colors" title="Delete">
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
