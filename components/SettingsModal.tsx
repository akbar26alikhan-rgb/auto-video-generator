
import React, { useState } from 'react';
import { ExternalKeys } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  keys: ExternalKeys;
  onSave: (keys: ExternalKeys) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, keys, onSave }) => {
  const [pexelsKey, setPexelsKey] = useState(keys.pexels || '');

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({ pexels: pexelsKey });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">External Integrations</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-300">Pexels API Key</label>
              <a href="https://www.pexels.com/api/new/" target="_blank" className="text-[10px] text-blue-400 hover:underline">Get Key</a>
            </div>
            <input
              type="password"
              value={pexelsKey}
              onChange={(e) => setPexelsKey(e.target.value)}
              placeholder="Enter Pexels API Key..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-white transition-all"
            />
            <p className="text-[10px] text-zinc-500">Allows fetching real stock visuals during storyboarding.</p>
          </div>

          <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
             <p className="text-xs text-blue-400/80 leading-relaxed">
               Note: These keys are stored locally in your browser. Gemini API keys are managed securely via the system environment.
             </p>
          </div>
        </div>

        <div className="p-6 bg-zinc-950/50 border-t border-zinc-800 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition-all text-sm font-semibold"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all text-sm font-semibold shadow-lg shadow-blue-900/20"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
