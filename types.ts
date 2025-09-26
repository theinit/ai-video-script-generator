
export enum AppState {
  START,
  STORY_INPUT,
  GENERATING_SCRIPT,
  SCRIPT_VIEW,
}

export interface Story {
  inicio: string;
  nudo: string;
  desenlace: string;
}

export interface Scene {
  sceneNumber: number;
  description: string;
  promptForVideoAI: string;
  initialImage: string; // base64 string
  finalImage: string; // base64 string
}

export interface ScenePromptData {
    sceneNumber: number;
    description: string;
    promptForVideoAI: string;
    initialImagePrompt: string;
    finalImagePrompt: string;
}
