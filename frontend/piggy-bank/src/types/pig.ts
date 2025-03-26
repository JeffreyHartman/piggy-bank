// src/types/pig.ts
export interface ConnectionPoint {
  x: number;
  y: number;
}

export interface PigFeature {
  id: string;
  name: string;
  path: string;
  enabled: boolean;
  previewImage?: string;
}

export interface UserPig {
  bodyId: string;
  facePropId: string;
  name?: string;
  lastSaved?: string;
}
