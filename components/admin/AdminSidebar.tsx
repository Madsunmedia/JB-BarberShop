"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  MessageSquare, 
  Star, 
  Scissors, 
  Clock, 
  Tag, 
  LineChart, 
  Settings, 
  LogOut,
  Menu,
  X 
} from "lucide-react";

interface AdminSidebarProps {
  userName: string;
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Appointments", href: "/admin/appointments", icon: Calendar },
  { label: "Clients", href: "/admin/clients", icon: Users },
  { label: "SMS Broadcast", href: "/admin/sms", icon: MessageSquare },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Services", href: "/admin/services", icon: Scissors },
  { label: "Schedule", href: "/admin/schedule", icon: Clock },
  { label: "Offers", href: "/admin/offers", icon: Tag },
  { label: "Analytics", href: "/admin/analytics", icon: LineChart },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar({ userName }: AdminSidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-bg-card border border-border rounded text-white"
      >
        <Menu className="w-6 h-6" />
      </button>

      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/80 z-40" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-bg-card border-r border-border 
        transform transition-transform duration-300 md:relative md:translate-x-0
        flex flex-col h-full overflow-y-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold text-gold">JB Admin</h2>
            <p className="text-text-muted text-xs mt-1">Logged in as {userName}</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-text-muted hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive 
                    ? "bg-gold/10 text-gold border border-gold/20" 
                    : "text-text-secondary hover:text-white hover:bg-bg"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-gold" : "text-text-muted"}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border mt-auto">
          <button 
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-400/10 transition-colors text-sm font-medium"
          >
            <LogOut className="w-5 h-5 opacity-70" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
