import React from "react";
import { NavLink } from "react-router-dom";
import { Terminal, Code2, Cpu, FileBox, Database } from "lucide-react";
import { cn } from "../../lib/utils";

const Sidebar = ({ className }) => {
  const routes = [
    { name: "JavaScript", path: "/javascript", icon: Code2 },
    { name: "TypeScript", path: "/typescript", icon: FileBox },
    { name: "DSA", path: "/dsa", icon: Terminal },
    { name: "System Design", path: "/system-design", icon: Cpu },
  ];

  return (
    <aside className={cn("bg-slate-50 flex flex-col h-full", className)}>
      {/* Logo/Header */}
      <div className="p-6 border-b border-black/10 flex items-center gap-3">
        <div className="w-3 h-3 bg-black animate-pulse" />
        <span className="font-mono text-xs font-black uppercase tracking-[0.2em]">
          Knowledge_Engine
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6">
        <div className="px-4 mb-4">
          <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">
            Protocol_Modules
          </span>
        </div>
        <ul className="space-y-1 px-3">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md font-mono text-xs uppercase font-bold transition-all",
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-600 hover:bg-black/5 hover:text-black"
                )
              }
            >
              <Database size={16} />
              <span>Overview</span>
            </NavLink>
          </li>
          {routes.map((route) => (
            <li key={route.path}>
              <NavLink
                to={route.path}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md font-mono text-xs uppercase font-bold transition-all",
                    isActive
                      ? "bg-black text-white"
                      : "text-slate-600 hover:bg-black/5 hover:text-black"
                  )
                }
              >
                <route.icon size={16} />
                <span>{route.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer System Status */}
      <div className="p-6 border-t border-black/10">
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 font-mono text-[9px] uppercase font-bold tracking-tighter text-slate-500">
          <div>
            <p className="mb-1">Version</p>
            <p className="text-slate-900">3.0.0_STABLE</p>
          </div>
          <div>
            <p className="mb-1">Status</p>
            <p className="text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              Online
            </p>
          </div>
          <div className="col-span-2 pt-3 border-t border-black/5">
            <p className="mb-1">Last Updated</p>
            <p className="text-slate-900">February 2026 // Auth: Senior Eng</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
