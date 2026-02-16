
export enum WorkflowStep {
  IDLE = 'IDLE',
  SCRIPTING = 'SCRIPTING',
  VOICEOVER = 'VOICEOVER',
  STORYBOARDING = 'STORYBOARDING',
  VIDEO_GEN = 'VIDEO_GEN',
  COMPLETED = 'COMPLETED'
}

export enum ImageProvider {
  GEMINI = 'gemini',
  PEXELS = 'pexels'
}

export interface ExternalKeys {
  pexels?: string;
}

export interface VideoScene {
  id: number;
  script: string;
  imagePrompt: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface VideoProject {
  id: string;
  topic: string;
  style: string;
  voice: string;
  aspectRatio: string;
  resolution: string;
  imageProvider: ImageProvider;
  scenes: VideoScene[];
  fullAudioUrl?: string;
  finalVideoUrl?: string;
  userVideoUrl?: string; // For uploaded reference clips
  status: WorkflowStep;
}

export interface GenerationConfig {
  topic: string;
  duration: number;
  voice: string;
  style: string;
  aspectRatio: "16:9" | "9:16";
  resolution: "720p" | "1080p";
  imageProvider: ImageProvider;
}
