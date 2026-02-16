
import React, { useState, useCallback, useEffect } from 'react';
import { WorkflowStep, VideoProject, GenerationConfig, VideoScene, ExternalKeys, ImageProvider } from './types';
import { VISUAL_STYLES, VOICES, SAMPLE_PROMPTS } from './constants';
import { GeminiService } from './services/gemini';
import { PexelsService } from './services/pexels';
import { Layout } from './components/Layout';
import { WorkflowDashboard } from './components/WorkflowDashboard';
import { SettingsModal } from './components/SettingsModal';

const STORAGE_KEY = 'VISIONARY_STUDIO_PROJECT_DATA';
const KEYS_STORAGE_KEY = 'VISIONARY_STUDIO_EXTERNAL_KEYS';

const App: React.FC = () => {
  const [project, setProject] = useState<VideoProject | null>(null);
  const [externalKeys, setExternalKeys] = useState<ExternalKeys>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyReady, setApiKeyReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Load project and keys from local storage on mount
  useEffect(() => {
    const savedProject = localStorage.getItem(STORAGE_KEY);
    if (savedProject) {
      try {
        setProject(JSON.parse(savedProject));
      } catch (e) { console.error(e); }
    }

    const savedKeys = localStorage.getItem(KEYS_STORAGE_KEY);
    if (savedKeys) {
      try {
        setExternalKeys(JSON.parse(savedKeys));
      } catch (e) { console.error(e); }
    }

    const checkKey = async () => {
      if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setApiKeyReady(hasKey);
      } else {
        setApiKeyReady(true);
      }
    };
    checkKey();
  }, []);

  // Save project to local storage
  useEffect(() => {
    if (project) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    }
  }, [project]);

  const saveExternalKeys = (keys: ExternalKeys) => {
    setExternalKeys(keys);
    localStorage.setItem(KEYS_STORAGE_KEY, JSON.stringify(keys));
  };

  const handleOpenKeyPicker = async () => {
    if (typeof window.aistudio?.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setApiKeyReady(true);
    }
  };

  const resetProject = useCallback(() => {
    if (window.confirm("Are you sure you want to start a new workflow?")) {
      setProject(null);
      localStorage.removeItem(STORAGE_KEY);
      setError(null);
    }
  }, []);

  const handleEditScene = async (sceneId: number, editPrompt: string) => {
    if (!project) return;
    setLoading(true);
    setError(null);
    const gemini = new GeminiService();
    try {
      const scene = project.scenes.find(s => s.id === sceneId);
      if (!scene || !scene.imageUrl) throw new Error("Scene image not found for editing");

      const editedImageUrl = await gemini.editImage(scene.imageUrl, editPrompt);
      
      const newScenes = project.scenes.map(s => 
        s.id === sceneId ? { ...s, imageUrl: editedImageUrl } : s
      );
      
      setProject({ ...project, scenes: newScenes });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to edit image");
    } finally {
      setLoading(false);
    }
  };

  const handleUploadVideo = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && project) {
        setProject({ ...project, userVideoUrl: e.target.result as string });
      }
    };
    reader.readAsDataURL(file);
  };

  const startWorkflow = async (config: GenerationConfig) => {
    setLoading(true);
    setError(null);
    const gemini = new GeminiService();
    const pexels = new PexelsService(externalKeys.pexels || '');

    try {
      const initialProject: VideoProject = {
        id: Math.random().toString(36).substr(2, 9),
        topic: config.topic,
        style: config.style,
        voice: config.voice,
        aspectRatio: config.aspectRatio,
        resolution: config.resolution,
        imageProvider: config.imageProvider,
        scenes: [],
        status: WorkflowStep.SCRIPTING
      };
      setProject(initialProject);

      // STEP 1: Scripting
      const scenes = await gemini.generateScript(config.topic, config.style);
      if (!scenes.length) throw new Error("Script generation failed.");
      setProject(prev => prev ? { ...prev, scenes, status: WorkflowStep.VOICEOVER } : null);

      // STEP 2: Voiceover
      const fullScript = scenes.map(s => s.script).join(' ');
      const audioUrl = await gemini.generateAudio(fullScript, config.voice);
      setProject(prev => prev ? { ...prev, fullAudioUrl: audioUrl, status: WorkflowStep.STORYBOARDING } : null);

      // STEP 3: Storyboarding
      const updatedScenes: VideoScene[] = [];
      const orientation = config.aspectRatio === '16:9' ? 'landscape' : 'portrait';
      
      for (const scene of scenes) {
        let imageUrl = '';
        if (config.imageProvider === ImageProvider.PEXELS) {
          imageUrl = await pexels.searchImage(scene.imagePrompt, orientation);
        } else {
          imageUrl = await gemini.generateImage(scene.imagePrompt, config.aspectRatio);
        }
        updatedScenes.push({ ...scene, imageUrl });
        setProject(prev => prev ? { ...prev, scenes: [...updatedScenes, ...scenes.slice(updatedScenes.length)] } : null);
      }

      setProject(prev => prev ? { ...prev, status: WorkflowStep.VIDEO_GEN } : null);

      // STEP 4: Video Generation (Veo)
      const finalPrompt = `Cinematic video about ${config.topic}. Style: ${config.style}. ${scenes.map(s => s.script).join('. ')}`;
      const finalVideoUrl = await gemini.generateVideo(
        finalPrompt, 
        updatedScenes[0]?.imageUrl, 
        config.aspectRatio, 
        config.resolution
      );

      setProject(prev => prev ? { ...prev, finalVideoUrl, status: WorkflowStep.COMPLETED } : null);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
      if (err.message?.includes("Requested entity was not found")) setApiKeyReady(false);
    } finally {
      setLoading(false);
    }
  };

  if (!apiKeyReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 text-center">
        <div className="max-w-md w-full bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-2xl space-y-6">
          <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto text-blue-500">
             <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">API Connection Required</h1>
          <p className="text-zinc-400 text-sm">You must select a billing-enabled Google API key to use the Veo video studio.</p>
          <button onClick={handleOpenKeyPicker} className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/20">Select API Key</button>
          <div className="text-xs text-zinc-500">
            Need help? Check the <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-blue-400 hover:underline">billing documentation</a>.
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout onReset={resetProject} onOpenSettings={() => setIsSettingsOpen(true)}>
      <WorkflowDashboard 
        project={project} 
        onStart={startWorkflow} 
        loading={loading}
        error={error}
        onEditScene={handleEditScene}
        onUploadVideo={handleUploadVideo}
      />
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        keys={externalKeys} 
        onSave={saveExternalKeys} 
      />
    </Layout>
  );
};

export default App;
