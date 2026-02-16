
import React from 'react';
import { PROJECT_ID } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  onReset?: () => void;
  onOpenSettings?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onReset, onOpenSettings }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-950 overflow-hidden text-zinc-300">
      {/* Sidebar - Navigation */}
      <aside className="w-full lg:w-72 bg-zinc-900 border-b lg:border-r border-zinc-800 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-blue-900/20">V</div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-white">Visionary</h1>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Video Studio v1.0</p>
          </div>
        </div>
        
        <div className="px-6 py-2">
          <div className="bg-zinc-950/50 border border-zinc-800 rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-500 uppercase">Connected Project</span>
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            </div>
            <p className="text-xs font-mono text-blue-400 truncate" title={PROJECT_ID}>
              {PROJECT_ID}
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <button 
            onClick={onReset}
            className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all font-semibold shadow-lg shadow-blue-900/20 active:scale-95 mb-6"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            New Workflow
          </button>
          
          <div className="space-y-1">
            <p className="px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Automations</p>
            <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              n8n Nodes
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Google Drive
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors text-sm font-medium">
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
              Google Sheets
            </button>
          </div>

          <div className="pt-6">
            <button 
              onClick={onOpenSettings}
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              API Connections
            </button>
          </div>
        </nav>
        
        <div className="p-4 mt-auto border-t border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-inner">
              AI
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">Connected Account</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                <p className="text-[10px] text-zinc-500 truncate uppercase tracking-tight font-bold">API Verified</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto scroll-smooth">
        {children}
      </main>
    </div>
  );
};
