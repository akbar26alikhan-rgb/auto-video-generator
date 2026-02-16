
import React from 'react';
import { ImageProvider } from './types';

// Project metadata provided for the studio environment
export const PROJECT_ID = 'gen-lang-client-0886168607';

export const IMAGE_PROVIDERS = [
  { id: ImageProvider.GEMINI, name: 'Gemini AI Generator', description: 'AI-generated custom visuals' },
  { id: ImageProvider.PEXELS, name: 'Pexels Stock', description: 'High-quality stock photography' },
];

export const VISUAL_STYLES = [
  { id: 'cinematic', name: 'Cinematic', description: 'Hyper-realistic with dramatic lighting' },
  { id: 'anime', name: 'Anime', description: 'Modern high-quality Japanese animation style' },
  { id: 'cyberpunk', name: 'Cyberpunk', description: 'Neon-soaked, futuristic and gritty' },
  { id: 'pixar', name: '3D Animation', description: 'Friendly, stylized Pixar-like characters' },
  { id: 'vaporwave', name: 'Vaporwave', description: 'Retro 80s aesthetics with pink and purple hues' },
  { id: 'lego', name: 'Lego Block', description: 'Everything is built from plastic bricks' },
];

export const VOICES = [
  { id: 'Kore', name: 'Kore (Calm)', description: 'Deep, soothing male voice' },
  { id: 'Puck', name: 'Puck (Energetic)', description: 'Bright, youthful voice' },
  { id: 'Charon', name: 'Charon (Narrator)', description: 'Professional storytelling voice' },
  { id: 'Fenrir', name: 'Fenrir (Intense)', description: 'Gravelly and powerful' },
  { id: 'Zephyr', name: 'Zephyr (Friendly)', description: 'Warm and approachable' },
];

export const SAMPLE_PROMPTS = [
  "The future of human-robot collaboration in deep space.",
  "A travel guide to a hidden underwater civilization.",
  "The evolution of fashion from the year 2024 to 3024.",
  "An educational snippet about how black holes warp time.",
];
