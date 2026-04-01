'use client';
import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, Activity, Globe, Package, TrendingUp, AlertTriangle, 
  Send, Zap, BarChart3, MapPin, Ship, Plane, Train, Navigation,
  Clock, IndianRupee, Layers, ChevronRight, ChevronLeft, Search, RotateCcw,
  Database, Radio, Cpu, CheckCircle2, Loader2, AlertOctagon, ArrowRight,
  CloudLightning, Newspaper, Route, Target, FlaskConical, LayoutDashboard,
  MessageSquareText, Box, Home, Settings, LogOut, Sun, Moon, X
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────────────────────────────────────────
   SupplyAlert Intelligence Matrix - Standalone Monolith
   A high-performance components hub for global logistics surveillance.
   ───────────────────────────────────────────────────────────────────────────── */

// --- Theme Management Hook ---
const useTheme = () => {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.classList.toggle('dark');
  };
  return { theme, toggleTheme };
};

// --- Mock API Layer ---
const mockApi = {
  getSummary: async () => ({
    riskScore: 72,
    totalShipments: 128,
    criticalAlerts: 4,
    totalCostImpact: 4200000,
    trendData: Array.from({length: 7}, (_, i) => ({ date: i, risk: 40 + Math.random()*40 }))
  }),
  queryNavi: async (q) => ({
    impactLevel: 'HIGH',
    situationSummary: 'Neural vectors suggest immediate rerouting of SHP-10234 due to evolving maritime congestion.',
    recommendations: [{ action: 'Establish Link: Route Alpha (Cape of Good Hope)' }]
  })
};

// --- Sub-Component: Top Navigation ---
const TopNav = ({ onBookClick, theme, toggleTheme }) => (
  <header className="h-20 px-10 flex items-center justify-between z-40 bg-surface/80 backdrop-blur-md border-b border-border text-foreground">
    <div className="flex items-center bg-surface-high/50 border border-border rounded-2xl px-5 py-2.5 w-[400px]">
      <Search className="text-muted mr-3" size={18} />
      <input className="bg-transparent border-none outline-none text-[13px] w-full font-bold placeholder:text-muted" placeholder="Search logistics signals..." />
    </div>
    <div className="flex items-center gap-6">
      <button onClick={toggleTheme} className="text-muted hover:text-foreground p-2 rounded-xl hover:bg-surface-high">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <div className="flex items-center gap-4 border-l border-border pl-6 cursor-pointer group">
        <div className="flex flex-col text-right">
          <span className="text-[13px] font-bold text-foreground">Alex Morgan</span>
          <span className="text-[11px] text-muted font-bold tracking-tight">Operations</span>
        </div>
        <div className="w-10 h-10 rounded-xl bg-surface-high flex items-center justify-center border border-border">
          <Database size={18} className="text-muted" />
        </div>
      </div>
    </div>
  </header>
);

// --- Main Monolith Application ---
export default function SupplyAlertApp() {
  const { theme, toggleTheme } = useTheme();
  const [summary, setSummary] = useState(null);
  const [naviHistory, setNaviHistory] = useState([]);
  
  useEffect(() => {
    mockApi.getSummary().then(setSummary);
  }, []);

  return (
    <div className="flex bg-background h-screen w-screen overflow-hidden text-foreground antialiased transition-colors duration-300">
      
      {/* Sidebar Interface */}
      <aside className="w-72 bg-surface border-r border-border h-full flex flex-col pt-10 pb-8 z-50">
        <div className="flex items-center gap-4 px-10 mb-16">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
             <Globe className="text-primary" size={24} />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight">SupplyAlert</span>
            <div className="text-[10px] font-bold text-muted tracking-widest uppercase leading-none mt-1">Intelligence Matrix</div>
          </div>
        </div>
        <nav className="flex flex-col gap-2 px-6 flex-1">
          <div className="text-[10px] font-black text-muted uppercase tracking-[0.25em] pl-4 mb-4">Operations</div>
          <div className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-primary/5 text-primary border border-primary/10">
            <LayoutDashboard size={18} />
            <span className="font-bold text-[13px]">Command Center</span>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        <TopNav theme={theme} toggleTheme={toggleTheme} />
        
        <main className="flex-1 overflow-y-auto px-10 pt-10 pb-8 scroll-smooth no-scrollbar">
          <div className="flex flex-col gap-10">
            
            {/* KPI Status Modules */}
            <div className="grid grid-cols-4 gap-8">
              {[
                { label: "Global Risk", val: `${summary?.riskScore || 0}%`, icon: ShieldAlert, color: "text-blue-600" },
                { label: "Pipeline Load", val: summary?.totalShipments || 0, icon: Package, color: "text-muted" },
                { label: "Anomalies", val: summary?.criticalAlerts || 0, icon: AlertTriangle, color: "text-rose-500" },
                { label: "Value Exposure", val: `₹${(summary?.totalCostImpact || 0) / 100000}L`, icon: IndianRupee, color: "text-foreground" }
              ].map(stat => (
                <div key={stat.label} className="bg-surface border border-border p-8 rounded-[32px] shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-surface-high rounded-xl"><stat.icon size={20} className={stat.color} /></div>
                    <div className="text-[10px] font-black text-muted uppercase tracking-widest">{stat.label}</div>
                  </div>
                  <div className="text-4xl font-bold tracking-tight">{stat.val}</div>
                </div>
              ))}
            </div>

            {/* Topology & Agent View */}
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-8 bg-surface border border-border rounded-[32px] p-10 h-[500px] shadow-sm relative overflow-hidden">
                <h3 className="text-2xl font-bold mb-2">Network Surveillance</h3>
                <p className="text-[11px] text-muted uppercase tracking-[0.2em] font-black">Strategic Topology Matrix</p>
                {/* SVG-based visualization logic would reside here */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                   <Globe size={300} />
                </div>
              </div>

              {/* Navi AI Agent Panel */}
              <div className="col-span-4 bg-surface border border-border rounded-[32px] p-8 shadow-sm flex flex-col h-[500px]">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Navigation size={22} className="text-blue-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold">Navi Assistant</h4>
                    <div className="text-[10px] text-muted font-black uppercase tracking-widest">Active Link Established</div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                  <Activity size={48} className="mb-4" />
                  <p className="text-[13px] font-bold">Awaiting Vector Inquiry</p>
                </div>
                <div className="mt-4 relative">
                  <input className="w-full bg-surface-high border border-border rounded-full px-6 py-4 text-sm outline-none" placeholder="Query Intelligence Layer..." />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center"><ArrowRight size={18} /></button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
