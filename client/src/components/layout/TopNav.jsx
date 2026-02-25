import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import Sidebar from "./Sidebar";
import { Button } from "../ui/button";

const TopNav = () => {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);
  const [open, setOpen] = useState(false);
  
  const currentPath = pathParts.length > 0 ? pathParts[pathParts.length - 1].replace("-", " ") : "overview";

  // Close sheet on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="h-16 border-b border-black/10 px-4 md:px-12 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-40 w-full">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 p-0 hover:bg-slate-100">
                <Menu size={20} className="text-slate-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64 border-r border-black/10">
              {/* Render the identical sidebar inside the mobile drawer */}
              <Sidebar className="w-full h-full border-none" />
            </SheetContent>
          </Sheet>
        </div>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs">
          <span className="text-slate-400 capitalize hidden sm:inline-block">docs</span>
          <span className="text-slate-300 hidden sm:inline-block">/</span>
          <span className="font-bold uppercase tracking-widest text-black">
            {currentPath}
          </span>
        </div>
      </div>
      
      {/* System Status */}
      <div className="flex items-center gap-4 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
        <span className="hidden md:inline-block text-slate-300 mr-2">V_3.0.0</span>
        <span className="flex items-center gap-2 text-emerald-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse drop-shadow-sm" />
          <span className="hidden sm:inline-block">System Online</span>
          <span className="sm:hidden">Active</span>
        </span>
      </div>
    </header>
  );
};

export default TopNav;
