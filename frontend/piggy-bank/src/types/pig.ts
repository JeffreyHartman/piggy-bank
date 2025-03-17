// src/types/pig.ts
export interface ConnectionPoint {
  x: number;
  y: number;
}

export interface PigPart {
  id: string;
  name: string;
  path: string;
  connectionPoints: {
    [key: string]: ConnectionPoint;
  };
  enabled: boolean;
  previewImage?: string;
}

export interface UserPig {
  bodyId: string;
  headId: string;
  earsId?: string;
  accessoriesIds?: string[];
  name?: string;
  lastSaved?: string;
}
