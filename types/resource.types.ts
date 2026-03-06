export type ResourceType = 'image' | 'video' | 'audio' | 'document' | 'archive';
export type ResourceUsage = 'game-thumbnail' | 'game-background' | 'banner' | 'icon' | 'other';

export interface Resource {
  id: string;
  name: string;
  originalName: string;
  type: ResourceType;
  mimeType: string;
  url: string;
  thumbnailUrl?: string;
  sizeBytes: number;
  dimensions?: { width: number; height: number };
  usage: ResourceUsage[];
  tags: string[];
  uploadedBy: string;
  uploadedAt: string;
  linkedGames: string[];
}
