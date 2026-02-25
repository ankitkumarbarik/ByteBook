import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import { ProgressiveBlur } from "../motion-primitives/progressive-blur";

const DocumentationLayout = () => {
  return (
    <div className="flex h-screen bg-white w-full overflow-hidden">
      {/* Sidebar - Fixed width */}
      <Sidebar className="w-64 border-r border-black/10 shrink-0 hidden md:block" />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto px-6 py-8 md:px-12 md:py-16 relative w-full h-full max-w-[1440px] mx-auto">
          {/* Top blur for scrolling content */}
          <ProgressiveBlur direction="top" className="absolute top-0 left-0 right-0 h-16 z-20 pointer-events-none" />
          
          {/* Background grid */}
          <div
            className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 100H0V0h100v100zM50 0v100M0 50h100' fill='none' stroke='%23000' stroke-width='1'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10 w-full min-h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DocumentationLayout;
