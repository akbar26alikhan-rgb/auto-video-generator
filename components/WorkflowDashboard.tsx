
import React, { useState, useEffect, useRef } from 'react';
import { WorkflowStep, VideoProject, GenerationConfig, ImageProvider } from '../types';
import { VISUAL_STYLES, VOICES, SAMPLE_PROMPTS, IMAGE_PROVIDERS } from '../constants';

interface Props {
  project: VideoProject | null;
  onStart: (config: GenerationConfig) => void;
  loading: boolean;
  error: string | null;
  onEditScene: (id: number, prompt: string) => Promise<void>;
  onUploadVideo: (file: File) => void;
}

export const WorkflowDashboard: React.FC<Props> = ({ project, onStart, loading, error, onEditScene, onUploadVideo }) => {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState(30);
  const [voice, setVoice] = useState(VOICES[0].id);
  const [style, setStyle] = useState(VISUAL_STYLES[0].id);
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16">("16:9");
  const [resolution, setResolution] = useState<"720p" | "1080p">("720p");
  const [imageProvider, setImageProvider] = useState<ImageProvider>(ImageProvider.GEMINI);
  const [editPrompts, setEditPrompts] = useState<Record<number, string>>({});
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Synchronize state with project if it changes (e.g., loaded from local storage)
  useEffect(() => {
    if (project) {
      setTopic(project.topic);
      setVoice(project.voice);
      setStyle(project.style);
      if (project.aspectRatio === "16:9" || project.aspectRatio === "9:16") {
        setAspectRatio(project.aspectRatio as "16:9" | "9:16");
      }
      if (project.resolution === "720p" || project.resolution === "1080p") {
        setResolution(project.resolution as "720p" | "1080p");
      }
      if (project.imageProvider) {
        setImageProvider(project.imageProvider);
      }
    }
  }, [project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onStart({ topic, duration, voice, style, aspectRatio, resolution, imageProvider });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadVideo(file);
  };

  const getStepStatus = (step: WorkflowStep) => {
    if (!project) return 'pending';
    const steps = [
      WorkflowStep.SCRIPTING,
      WorkflowStep.VOICEOVER,
      WorkflowStep.STORYBOARDING,
      WorkflowStep.VIDEO_GEN,
      WorkflowStep.COMPLETED
    ];
    const currentIndex = steps.indexOf(project.status);
    const stepIndex = steps.indexOf(step);

    if (currentIndex > stepIndex) return 'completed';
    if (currentIndex === stepIndex) return loading ? 'loading' : 'completed';
    return 'pending';
  };

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-white">AI Production Hub</h2>
          <p className="text-zinc-400">Transform concepts into broadcast-ready video content in minutes.</p>
        </div>
        {project && (
          <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-xl">
             <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
             <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Workspace Recovered</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Production Form */}
        <div className="lg:col-span-5 space-y-8">
          <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 shadow-xl relative overflow-hidden">
            {loading && <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 animate-[loading_2s_infinite]" />}
            
            <div className="space-y-4">
              <label className="block text-sm font-medium text-zinc-300">Video Topic or Idea</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., A documentary snippet about the James Webb Space Telescope discovery of early galaxies..."
                className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-white"
                disabled={loading}
              />
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PROMPTS.slice(0, 2).map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setTopic(p)}
                    className="text-[10px] bg-zinc-800 hover:bg-zinc-700 text-zinc-400 px-3 py-1 rounded-full border border-zinc-700 transition-colors"
                  >
                    Try: {p.substring(0, 30)}...
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-zinc-300">Visual Source</label>
              <div className="grid grid-cols-2 gap-2">
                {IMAGE_PROVIDERS.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setImageProvider(p.id)}
                    className={`p-3 text-left rounded-xl border transition-all ${
                      imageProvider === p.id 
                      ? 'bg-blue-600/10 border-blue-500 text-white' 
                      : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                    }`}
                  >
                    <p className="text-xs font-bold">{p.name}</p>
                    <p className="text-[10px] opacity-70">{p.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-zinc-300">Visual Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm outline-none text-white appearance-none"
                  disabled={loading}
                >
                  {VISUAL_STYLES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-zinc-300">Voiceover</label>
                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm outline-none text-white appearance-none"
                  disabled={loading}
                >
                  {VOICES.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-zinc-300">Aspect Ratio</label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value as "16:9" | "9:16")}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm outline-none text-white appearance-none"
                  disabled={loading}
                >
                  <option value="16:9">16:9 Landscape</option>
                  <option value="9:16">9:16 Portrait</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-zinc-300">Target Resolution</label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value as "720p" | "1080p")}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm outline-none text-white appearance-none"
                  disabled={loading}
                >
                  <option value="720p">720p (HD)</option>
                  <option value="1080p">1080p (FHD)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-zinc-300">Reference Video (Optional)</label>
              <div 
                onClick={() => videoInputRef.current?.click()}
                className="w-full bg-zinc-950 border border-dashed border-zinc-800 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500/50 transition-all group"
              >
                {project?.userVideoUrl ? (
                  <div className="flex flex-col items-center gap-2">
                    <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-xs text-zinc-400">Video Uploaded Successfully</p>
                    <button 
                      type="button" 
                      onClick={(e) => { e.stopPropagation(); onUploadVideo(null as any); }}
                      className="text-[10px] text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <svg className="w-8 h-8 text-zinc-700 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-xs text-zinc-500">Upload introduction or B-roll clips</p>
                  </div>
                )}
                <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={handleFileChange} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !topic}
              className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-3 ${
                loading 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 text-white active:scale-95'
              }`}
            >
              {loading && (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              {loading ? 'Production in Progress...' : project ? 'Regenerate Workflow' : 'Start Workflow'}
            </button>

            {error && (
              <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl text-red-400 text-xs text-center">
                {error}
              </div>
            )}
          </form>

          {/* Workflow Status Tracking */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase text-zinc-500 tracking-wider">Production pipeline</h3>
            <div className="space-y-3">
              {[
                { step: WorkflowStep.SCRIPTING, label: 'AI Scripting', desc: 'Crafting hook, segments, and prompts' },
                { step: WorkflowStep.VOICEOVER, label: 'Voice Synthesis', desc: 'Generating human-like narration' },
                { step: WorkflowStep.STORYBOARDING, label: 'Scene Generation', desc: 'Developing visual frames' },
                { step: WorkflowStep.VIDEO_GEN, label: 'Cinematic Render', desc: 'Veo 3.1 video generation' },
              ].map((item, idx) => {
                const status = getStepStatus(item.step);
                return (
                  <div key={idx} className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    status === 'loading' ? 'bg-blue-600/5 border-blue-500/30' : 'bg-zinc-900/50 border-zinc-800/50'
                  }`}>
                    <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center ${
                      status === 'completed' ? 'bg-green-500 text-zinc-950' : 
                      status === 'loading' ? 'bg-blue-500 text-zinc-950 animate-pulse' : 
                      'bg-zinc-800 text-zinc-500'
                    }`}>
                      {status === 'completed' && (
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                      {status === 'loading' && <div className="w-2 h-2 rounded-full bg-white animate-ping" />}
                      {status === 'pending' && <span className="text-[10px] font-bold">{idx + 1}</span>}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${status === 'pending' ? 'text-zinc-500' : 'text-zinc-200'}`}>{item.label}</p>
                      <p className="text-xs text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Preview / Result Area */}
        <div className="lg:col-span-7 space-y-6">
          <div className={`bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden relative flex items-center justify-center shadow-2xl group ${aspectRatio === "16:9" ? "aspect-video" : "aspect-[9/16] max-h-[700px] mx-auto"}`}>
            {project?.finalVideoUrl ? (
              <video 
                src={project.finalVideoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
            ) : project?.scenes?.[0]?.imageUrl ? (
              <div className="relative w-full h-full">
                <img 
                  src={project.scenes[0].imageUrl} 
                  alt="Preview" 
                  className="w-full h-full object-cover opacity-50 blur-sm"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  <div className="space-y-2">
                    <p className="font-bold text-xl text-white">Generating Video...</p>
                    <p className="text-zinc-400 text-sm max-w-sm">
                      Our Veo 3.1 engine is crafting high-fidelity motion for your script. This usually takes 1-3 minutes.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-zinc-600 text-center p-12">
                <svg className="w-20 h-20 mb-4 opacity-10" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 10l5 3-5 3v-6z" />
                </svg>
                <p className="font-medium">No project active</p>
                <p className="text-sm">Configure your studio parameters and click 'Start Workflow'</p>
              </div>
            )}

            {project?.status === WorkflowStep.VOICEOVER && (
              <div className="absolute bottom-10 left-0 right-0 text-center px-10">
                <div className="inline-block bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
                  <p className="text-blue-400 font-mono text-xs mb-1 uppercase tracking-tighter">Audio Synthesis Active</p>
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-1 h-4 bg-blue-500 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {project?.fullAudioUrl && project.status !== WorkflowStep.COMPLETED && (
              <div className="absolute top-4 right-4">
                <div className="bg-black/40 backdrop-blur-sm p-2 rounded-full border border-white/5 group-hover:opacity-100 opacity-0 transition-opacity">
                   <audio src={project.fullAudioUrl} controls className="h-8 w-40 opacity-50" />
                </div>
              </div>
            )}
          </div>

          {/* Script & Assets Preview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 h-[500px] overflow-y-auto">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Script & Narration
              </h4>
              <div className="space-y-6">
                {project?.scenes.length ? project.scenes.map((s, idx) => (
                  <div key={idx} className="space-y-2 group">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase">Scene {idx + 1}</p>
                    <p className="text-sm text-zinc-300 leading-relaxed italic border-l-2 border-blue-600/30 pl-3">
                      "{s.script}"
                    </p>
                  </div>
                )) : (
                  <p className="text-sm text-zinc-600">Scripts will appear here once generation begins.</p>
                )}
              </div>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 h-[500px] overflow-y-auto">
               <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Storyboard (AI Edit Active)
              </h4>
              <div className="space-y-8">
                {project?.scenes.map((s, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className={`bg-zinc-950 rounded-xl overflow-hidden relative group border border-zinc-800 shadow-inner ${aspectRatio === "16:9" ? "aspect-video" : "aspect-[9/16]"}`}>
                      {s.imageUrl ? (
                        <img src={s.imageUrl} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                           <div className="w-4 h-4 border-2 border-zinc-700 border-t-zinc-400 rounded-full animate-spin" />
                        </div>
                      )}
                      <div className="absolute top-1 left-1 bg-black/50 text-[8px] px-1.5 py-0.5 rounded font-bold uppercase text-white">Scene {idx + 1}</div>
                    </div>
                    
                    {s.imageUrl && (
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Edit: 'Add retro filter'..." 
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-[10px] text-zinc-300 outline-none focus:border-blue-500/50"
                          value={editPrompts[s.id] || ''}
                          onChange={(e) => setEditPrompts({ ...editPrompts, [s.id]: e.target.value })}
                        />
                        <button 
                          onClick={() => onEditScene(s.id, editPrompts[s.id] || '')}
                          disabled={loading || !editPrompts[s.id]}
                          className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-[10px] font-bold transition-all disabled:opacity-50"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {!project?.scenes.length && <p className="text-sm text-zinc-600">Frame previews will appear here.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
