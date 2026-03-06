import type { Resource } from '@/types/resource.types';

export const MOCK_RESOURCES: Resource[] = [
  { id: 'res-001', name: 'wild-fortune-thumb.webp', originalName: 'wild-fortune-thumb.webp', type: 'image', mimeType: 'image/webp', url: 'https://picsum.photos/seed/wild-fortune/800/600', thumbnailUrl: 'https://picsum.photos/seed/wild-fortune/200/150', sizeBytes: 124800, dimensions: { width: 800, height: 600 }, usage: ['game-thumbnail'], tags: ['slots', 'pragmatic'], uploadedBy: 'content@rgp.io', uploadedAt: '2024-11-15T10:00:00Z', linkedGames: ['001'] },
  { id: 'res-002', name: 'wild-fortune-bg.jpg', originalName: 'wild-fortune-background.jpg', type: 'image', mimeType: 'image/jpeg', url: 'https://picsum.photos/seed/wild-fortune-bg/1920/1080', thumbnailUrl: 'https://picsum.photos/seed/wild-fortune-bg/200/113', sizeBytes: 512000, dimensions: { width: 1920, height: 1080 }, usage: ['game-background'], tags: ['slots', 'pragmatic'], uploadedBy: 'content@rgp.io', uploadedAt: '2024-11-15T10:05:00Z', linkedGames: ['001'] },
  { id: 'res-003', name: 'starburst-logo.png', originalName: 'starburst-logo.png', type: 'image', mimeType: 'image/png', url: 'https://picsum.photos/seed/starburst-logo/400/200', thumbnailUrl: 'https://picsum.photos/seed/starburst-logo/200/100', sizeBytes: 32768, dimensions: { width: 400, height: 200 }, usage: ['icon'], tags: ['netent', 'logo'], uploadedBy: 'admin@rgp.io', uploadedAt: '2024-10-20T14:30:00Z', linkedGames: ['009'] },
  { id: 'res-004', name: 'home-banner-2025.webp', originalName: 'home-banner-2025.webp', type: 'image', mimeType: 'image/webp', url: 'https://picsum.photos/seed/banner-2025/1600/600', thumbnailUrl: 'https://picsum.photos/seed/banner-2025/200/75', sizeBytes: 290000, dimensions: { width: 1600, height: 600 }, usage: ['banner'], tags: ['marketing', '2025', 'promo'], uploadedBy: 'marketing@rgp.io', uploadedAt: '2025-01-02T09:00:00Z', linkedGames: [] },
  { id: 'res-005', name: 'sweet-bonanza-thumb.webp', originalName: 'sweet-bonanza-thumb.webp', type: 'image', mimeType: 'image/webp', url: 'https://picsum.photos/seed/sweet-bonanza/800/600', thumbnailUrl: 'https://picsum.photos/seed/sweet-bonanza/200/150', sizeBytes: 98304, dimensions: { width: 800, height: 600 }, usage: ['game-thumbnail'], tags: ['slots', 'pragmatic', 'featured'], uploadedBy: 'content@rgp.io', uploadedAt: '2024-09-10T11:15:00Z', linkedGames: ['012'] },
  { id: 'res-006', name: 'provider-overview.pdf', originalName: 'Provider Integration Overview Q1 2025.pdf', type: 'document', mimeType: 'application/pdf', url: '#', sizeBytes: 2097152, usage: ['other'], tags: ['documentation', 'integration'], uploadedBy: 'admin@rgp.io', uploadedAt: '2025-01-05T08:00:00Z', linkedGames: [] },
  { id: 'res-007', name: 'jackpot-sfx.mp3', originalName: 'jackpot-win-sound.mp3', type: 'audio', mimeType: 'audio/mpeg', url: '#', sizeBytes: 655360, usage: ['other'], tags: ['audio', 'sfx', 'jackpot'], uploadedBy: 'audio@rgp.io', uploadedAt: '2024-08-22T16:00:00Z', linkedGames: ['001', '007', '012'] },
  { id: 'res-008', name: 'evolution-promo.mp4', originalName: 'evolution-gaming-promo.mp4', type: 'video', mimeType: 'video/mp4', url: '#', thumbnailUrl: 'https://picsum.photos/seed/evolution-video/200/113', sizeBytes: 52428800, dimensions: { width: 1920, height: 1080 }, usage: ['banner'], tags: ['evolution', 'live', 'promo'], uploadedBy: 'marketing@rgp.io', uploadedAt: '2024-12-01T10:00:00Z', linkedGames: ['005', '018'] },
  { id: 'res-009', name: 'casino-logo-dark.svg', originalName: 'casino-logo-dark.svg', type: 'image', mimeType: 'image/svg+xml', url: '#', thumbnailUrl: 'https://picsum.photos/seed/casino-logo/200/80', sizeBytes: 8192, dimensions: { width: 200, height: 80 }, usage: ['icon'], tags: ['brand', 'logo'], uploadedBy: 'design@rgp.io', uploadedAt: '2024-07-15T09:00:00Z', linkedGames: [] },
  { id: 'res-010', name: 'book-of-dead-thumb.webp', originalName: 'book-of-dead-thumb.webp', type: 'image', mimeType: 'image/webp', url: 'https://picsum.photos/seed/book-of-dead/800/600', thumbnailUrl: 'https://picsum.photos/seed/book-of-dead/200/150', sizeBytes: 115200, dimensions: { width: 800, height: 600 }, usage: ['game-thumbnail'], tags: ['slots', 'playngo'], uploadedBy: 'content@rgp.io', uploadedAt: '2024-09-25T14:00:00Z', linkedGames: ['008'] },
  { id: 'res-011', name: 'lobby-bg.jpg', originalName: 'lobby-background-full.jpg', type: 'image', mimeType: 'image/jpeg', url: 'https://picsum.photos/seed/lobby-bg/2560/1440', thumbnailUrl: 'https://picsum.photos/seed/lobby-bg/200/113', sizeBytes: 1048576, dimensions: { width: 2560, height: 1440 }, usage: ['game-background', 'banner'], tags: ['lobby', 'background', 'fullscreen'], uploadedBy: 'design@rgp.io', uploadedAt: '2025-01-12T11:30:00Z', linkedGames: [] },
  { id: 'res-012', name: 'icons-sprite.png', originalName: 'icons-sprite-sheet.png', type: 'image', mimeType: 'image/png', url: 'https://picsum.photos/seed/icons/512/512', thumbnailUrl: 'https://picsum.photos/seed/icons/200/200', sizeBytes: 204800, dimensions: { width: 512, height: 512 }, usage: ['icon'], tags: ['ui', 'icons', 'sprite'], uploadedBy: 'design@rgp.io', uploadedAt: '2024-06-01T08:00:00Z', linkedGames: [] },
];

export function searchResources(query: string, type?: string): Resource[] {
  let result = MOCK_RESOURCES;
  if (query) {
    const q = query.toLowerCase();
    result = result.filter((r) => r.name.toLowerCase().includes(q) || r.tags.some((t) => t.includes(q)));
  }
  if (type) {
    result = result.filter((r) => r.type === type);
  }
  return result;
}
