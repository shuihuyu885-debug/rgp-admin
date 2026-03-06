'use client';

import { useState, useMemo } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Plus, Grid3x3, List, Search, Filter, X, SortAsc, SortDesc, Eye, Edit, MoreHorizontal, Play } from 'lucide-react';
import { searchGames, MOCK_GAMES } from '@/data/games.data';
import { MOCK_PROVIDERS } from '@/data/providers.data';
import { GameCard } from './GameCard';
import { cn, formatDate } from '@/lib/utils';
import {
  useReactTable, getCoreRowModel, getSortedRowModel,
  getFilteredRowModel, getPaginationRowModel,
  createColumnHelper, flexRender, type SortingState,
} from '@tanstack/react-table';
import type { Game } from '@/types/game.types';

const columnHelper = createColumnHelper<Game>();

const STATUS_STYLES: Record<string, string> = {
  active: 'bg-emerald-400/15 text-emerald-400',
  inactive: 'bg-slate-400/15 text-slate-400',
  draft: 'bg-amber-400/15 text-amber-400',
  deprecated: 'bg-rose-400/15 text-rose-400',
};

const CATEGORY_COLORS: Record<string, string> = {
  slots: '#60a5fa', table: '#34d399', live: '#f472b6',
  crash: '#fb923c', virtual: '#a78bfa', lottery: '#fbbf24',
};

const CATEGORIES = ['slots', 'table', 'live', 'crash', 'virtual', 'lottery'];
const STATUSES = ['active', 'inactive', 'draft', 'deprecated'];

export function GameRepository() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>((searchParams.get('view') as 'grid' | 'table') ?? 'grid');
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sorting, setSorting] = useState<SortingState>([]);

  const filteredGames = useMemo(
    () => searchGames(search, {
      status: selectedStatuses.length ? selectedStatuses : undefined,
      category: selectedCategories.length ? selectedCategories : undefined,
      provider: selectedProviders.length ? selectedProviders : undefined,
    }),
    [search, selectedStatuses, selectedCategories, selectedProviders]
  );

  const hasFilters = selectedStatuses.length > 0 || selectedCategories.length > 0 || selectedProviders.length > 0;

  const columns = useMemo(() => [
    columnHelper.display({
      id: 'game',
      header: 'Game',
      cell: ({ row }) => (
        <Link href={`/games/repository/${row.original.id}`} className="flex items-center gap-3 group">
          <img src={row.original.thumbnail} alt="" className="w-12 h-9 rounded object-cover shrink-0" />
          <div>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] group-hover:text-[rgb(var(--accent))] transition-colors">{row.original.metadata.title}</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">{row.original.slug}</p>
          </div>
        </Link>
      ),
    }),
    columnHelper.accessor('provider', {
      header: 'Provider',
      cell: (info) => <span className="text-sm text-[rgb(var(--text-secondary))]">{info.getValue()}</span>,
    }),
    columnHelper.accessor('category', {
      header: 'Category',
      cell: (info) => (
        <span className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ background: CATEGORY_COLORS[info.getValue()] + 'cc' }}>
          {info.getValue()}
        </span>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => (
        <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', STATUS_STYLES[info.getValue()])}>
          {info.getValue().charAt(0).toUpperCase() + info.getValue().slice(1)}
        </span>
      ),
    }),
    columnHelper.accessor('metadata.rtp', {
      header: 'RTP',
      cell: (info) => <span className="text-xs font-mono text-[rgb(var(--text-primary))]">{info.getValue().toFixed(2)}%</span>,
    }),
    columnHelper.accessor('artifact.version', {
      header: 'Version',
      cell: (info) => <span className="text-xs font-mono text-[rgb(var(--text-muted))]">v{info.getValue()}</span>,
    }),
    columnHelper.accessor('updatedAt', {
      header: 'Updated',
      cell: (info) => <span className="text-xs text-[rgb(var(--text-muted))]">{formatDate(info.getValue())}</span>,
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/games/repository/${row.original.id}`} className="p-1.5 rounded hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] transition-colors" title="View">
            <Eye className="w-3.5 h-3.5" />
          </Link>
          <Link href={`/games/repository/${row.original.id}/edit`} className="p-1.5 rounded hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] transition-colors" title="Edit">
            <Edit className="w-3.5 h-3.5" />
          </Link>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: filteredGames,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 15 } },
  });

  function toggleFilter<T>(arr: T[], setArr: (v: T[]) => void, val: T) {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Game Repository</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
            {filteredGames.length} of {MOCK_GAMES.length} games
          </p>
        </div>
        <Link
          href="/games/repository/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" /> New Game
        </Link>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-muted))]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search games..."
            className={cn(
              'w-full pl-9 pr-4 py-2 rounded-lg text-sm',
              'bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))]',
              'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))]',
              'outline-none focus:border-[rgb(var(--accent))] transition-colors'
            )}
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-3.5 h-3.5 text-[rgb(var(--text-muted))]" />
            </button>
          )}
        </div>

        {/* Filter button */}
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-colors',
            hasFilters
              ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]'
              : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]'
          )}
        >
          <Filter className="w-4 h-4" />
          Filters
          {hasFilters && (
            <span className="w-4 h-4 rounded-full bg-[rgb(var(--accent))] text-white text-[10px] flex items-center justify-center">
              {selectedStatuses.length + selectedCategories.length + selectedProviders.length}
            </span>
          )}
        </button>

        {hasFilters && (
          <button
            onClick={() => { setSelectedStatuses([]); setSelectedCategories([]); setSelectedProviders([]); }}
            className="flex items-center gap-1.5 text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors"
          >
            <X className="w-3 h-3" /> Clear filters
          </button>
        )}

        {/* View toggle */}
        <div className="flex items-center border border-[rgb(var(--border-color))] rounded-lg overflow-hidden ml-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={cn('p-2 transition-colors', viewMode === 'grid' ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={cn('p-2 transition-colors', viewMode === 'table' ? 'bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-secondary))]')}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filters panel */}
      {filterOpen && (
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Status */}
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-2 block">Status</label>
              <div className="flex flex-wrap gap-1.5">
                {STATUSES.map((s) => (
                  <button key={s} onClick={() => toggleFilter(selectedStatuses, setSelectedStatuses, s)}
                    className={cn('px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors capitalize', selectedStatuses.includes(s) ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]')}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {/* Category */}
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-2 block">Category</label>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => toggleFilter(selectedCategories, setSelectedCategories, c)}
                    className={cn('px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors capitalize', selectedCategories.includes(c) ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]')}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            {/* Provider */}
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text-secondary))] mb-2 block">Provider</label>
              <div className="flex flex-wrap gap-1.5">
                {MOCK_PROVIDERS.map((p) => (
                  <button key={p.id} onClick={() => toggleFilter(selectedProviders, setSelectedProviders, p.name)}
                    className={cn('px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors', selectedProviders.includes(p.name) ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]' : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]')}>
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
          {filteredGames.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 rounded-xl bg-[rgb(var(--surface-elevated))] flex items-center justify-center mb-3">
                <Search className="w-6 h-6 text-[rgb(var(--text-muted))]" />
              </div>
              <p className="text-sm font-medium text-[rgb(var(--text-primary))]">No games found</p>
              <p className="text-xs text-[rgb(var(--text-secondary))] mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-[rgb(var(--border-color))]">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        className={cn(
                          'text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap',
                          header.column.getCanSort() && 'cursor-pointer hover:text-[rgb(var(--text-primary))] select-none'
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="flex items-center gap-1">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getIsSorted() === 'asc' && <SortAsc className="w-3 h-3" />}
                          {header.column.getIsSorted() === 'desc' && <SortDesc className="w-3 h-3" />}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="border-b border-[rgb(var(--border-color))] last:border-0 hover:bg-[rgb(var(--surface-elevated))] transition-colors group">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
                {table.getRowModel().rows.length === 0 && (
                  <tr>
                    <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-[rgb(var(--text-secondary))]">
                      No games match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-[rgb(var(--border-color))]">
            <span className="text-xs text-[rgb(var(--text-secondary))]">
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()} · {filteredGames.length} results
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-3 py-1.5 rounded-lg text-xs border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-3 py-1.5 rounded-lg text-xs border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
