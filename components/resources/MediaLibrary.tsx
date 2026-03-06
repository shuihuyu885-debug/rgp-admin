'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Grid3x3, List, Search, X, Image, Film, Music, FileText, Archive, Eye, Download, Trash2 } from 'lucide-react';
import { searchResources, MOCK_RESOURCES } from '@/data/resources.data';
import { cn, formatBytes, formatRelative } from '@/lib/utils';
import type { Resource } from '@/types/resource.types';
import { toast } from 'sonner';

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  image: Image,
  video: Film,
  audio: Music,
  document: FileText,
  archive: Archive,
};

const TYPE_LABELS: Record<string, string> = {
  image: 'Images',
  video: 'Videos',
  audio: 'Audio',
  document: 'Documents',
  archive: 'Archives',
};

function ResourcePreviewModal({ resource, onClose }: { resource: Resource; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-2xl shadow-2xl overflow-hidden">
        {/* Image preview */}
        {resource.type === 'image' && (
          <div className="bg-[rgb(var(--bg))] flex items-center justify-center" style={{ height: 320 }}>
            <img src={resource.url} alt={resource.name} className="max-w-full max-h-full object-contain" />
          </div>
        )}
        {resource.type !== 'image' && (
          <div className="bg-[rgb(var(--bg))] flex items-center justify-center" style={{ height: 200 }}>
            <div className="flex flex-col items-center gap-3 text-[rgb(var(--text-muted))]">
              {React.createElement(TYPE_ICONS[resource.type] ?? FileText, { className: 'w-12 h-12' })}
              <span className="text-sm">{resource.mimeType}</span>
            </div>
          </div>
        )}
        {/* Metadata */}
        <div className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))]">{resource.name}</h3>
              <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{resource.originalName}</p>
            </div>
            <button onClick={onClose} className="p-1 rounded hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))]">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Type', value: resource.mimeType },
              { label: 'Size', value: formatBytes(resource.sizeBytes) },
              ...(resource.dimensions ? [{ label: 'Dimensions', value: `${resource.dimensions.width}×${resource.dimensions.height}` }] : []),
              { label: 'Uploaded', value: formatRelative(resource.uploadedAt) },
            ].map(({ label, value }) => (
              <div key={label} className="p-2.5 rounded-lg bg-[rgb(var(--surface-elevated))]">
                <p className="text-[10px] text-[rgb(var(--text-muted))]">{label}</p>
                <p className="text-xs font-medium text-[rgb(var(--text-primary))] mt-0.5 truncate">{value}</p>
              </div>
            ))}
          </div>
          {resource.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {resource.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded-md text-[10px] bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))] border border-[rgb(var(--border-color))]">{t}</span>
              ))}
            </div>
          )}
          <div className="flex justify-end mt-4">
            <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

import React from 'react';

export function MediaLibrary() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [preview, setPreview] = useState<Resource | null>(null);
  const [uploading, setUploading] = useState(false);

  const resources = searchResources(search, typeFilter || undefined);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      toast.success(`${acceptedFiles.length} file${acceptedFiles.length > 1 ? 's' : ''} uploaded successfully`);
    }, 1500);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [], 'video/*': [], 'audio/*': [], 'application/pdf': [] },
    noClick: true,
  });

  return (
    <div {...getRootProps()} className="space-y-5">
      <input {...getInputProps()} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Media Library</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{resources.length} of {MOCK_RESOURCES.length} assets</p>
        </div>
        <label className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all',
          uploading
            ? 'bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-secondary))]'
            : 'bg-[rgb(var(--accent))] text-white hover:opacity-90'
        )}>
          <Upload className={cn('w-4 h-4', uploading && 'animate-bounce')} />
          {uploading ? 'Uploading...' : 'Upload Files'}
          {!uploading && <input type="file" className="hidden" multiple onChange={(e) => onDrop(Array.from(e.target.files ?? []))} />}
        </label>
      </div>

      {/* Drop zone banner */}
      {isDragActive && (
        <div className="border-2 border-dashed border-[rgb(var(--accent))] rounded-xl p-8 text-center bg-[rgb(var(--accent)/0.05)]">
          <Upload className="w-8 h-8 text-[rgb(var(--accent))] mx-auto mb-2" />
          <p className="text-sm font-medium text-[rgb(var(--accent))]">Drop files here to upload</p>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-muted))]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resources..."
            className={cn('w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
          />
        </div>

        {/* Type filter */}
        <div className="flex items-center gap-1.5">
          {['', 'image', 'video', 'audio', 'document'].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                typeFilter === t
                  ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))] border border-[rgb(var(--accent)/0.3)]'
                  : 'border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]'
              )}
            >
              {t ? TYPE_LABELS[t] : 'All'}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex items-center border border-[rgb(var(--border-color))] rounded-lg overflow-hidden ml-auto">
          <button onClick={() => setViewMode('grid')} className={cn('p-2 transition-colors', viewMode === 'grid' ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}>
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button onClick={() => setViewMode('list')} className={cn('p-2 transition-colors', viewMode === 'list' ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}>
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid view */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {resources.map((resource) => {
            const TypeIcon = TYPE_ICONS[resource.type] ?? FileText;
            return (
              <div
                key={resource.id}
                onClick={() => setPreview(resource)}
                className="group bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden cursor-pointer card-hover"
              >
                <div className="relative aspect-square bg-[rgb(var(--surface-elevated))] flex items-center justify-center overflow-hidden">
                  {resource.thumbnailUrl || (resource.type === 'image') ? (
                    <img src={resource.thumbnailUrl ?? resource.url} alt={resource.name} className="w-full h-full object-cover" />
                  ) : (
                    <TypeIcon className="w-8 h-8 text-[rgb(var(--text-muted))]" />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-2">
                  <p className="text-xs font-medium text-[rgb(var(--text-primary))] truncate">{resource.name}</p>
                  <p className="text-[10px] text-[rgb(var(--text-muted))] mt-0.5">{formatBytes(resource.sizeBytes)}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List view */}
      {viewMode === 'list' && (
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-[rgb(var(--border-color))]">
              <tr>
                {['Name', 'Type', 'Size', 'Uploaded By', 'Date', ''].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resources.map((resource) => {
                const TypeIcon = TYPE_ICONS[resource.type] ?? FileText;
                return (
                  <tr key={resource.id} className="border-b border-[rgb(var(--border-color))] last:border-0 hover:bg-[rgb(var(--surface-elevated))] transition-colors group">
                    <td className="px-4 py-3">
                      <button onClick={() => setPreview(resource)} className="flex items-center gap-3 group/link">
                        <TypeIcon className="w-4 h-4 text-[rgb(var(--text-muted))] shrink-0" />
                        <span className="text-sm font-medium text-[rgb(var(--text-primary))] group-hover/link:text-[rgb(var(--accent))] transition-colors">{resource.name}</span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-xs text-[rgb(var(--text-secondary))]">{resource.mimeType}</td>
                    <td className="px-4 py-3 text-xs font-mono text-[rgb(var(--text-secondary))]">{formatBytes(resource.sizeBytes)}</td>
                    <td className="px-4 py-3 text-xs text-[rgb(var(--text-secondary))]">{resource.uploadedBy}</td>
                    <td className="px-4 py-3 text-xs text-[rgb(var(--text-muted))]">{formatRelative(resource.uploadedAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setPreview(resource)} className="p-1.5 rounded hover:bg-[rgb(var(--surface))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-[rgb(var(--surface))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-rose-400/10 text-[rgb(var(--text-muted))] hover:text-rose-400 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {resources.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <Image className="w-10 h-10 text-[rgb(var(--text-muted))] mb-3" />
          <p className="text-sm font-medium text-[rgb(var(--text-primary))]">No resources found</p>
        </div>
      )}

      {/* Preview modal */}
      {preview && <ResourcePreviewModal resource={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
