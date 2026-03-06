'use client';

import { useState, useMemo } from 'react';
import { Plus, Download, Upload, Search, Shield, ShieldCheck, ShieldX, CheckCircle, Clock, XCircle, KeyRound } from 'lucide-react';
import { MOCK_USERS } from '@/data/users.data';
import { PERMISSIONS_RESOURCES, PERMISSIONS_ACTIONS } from '@/lib/constants';
import { cn, formatRelative } from '@/lib/utils';
import type { User, UserRole } from '@/types/user.types';
import {
  useReactTable, getCoreRowModel, getSortedRowModel,
  getPaginationRowModel, createColumnHelper, flexRender,
  type SortingState,
} from '@tanstack/react-table';
import { toast } from 'sonner';

const ROLE_STYLES: Record<UserRole, string> = {
  'super-admin': 'bg-rose-400/15 text-rose-400 border-rose-400/20',
  'admin': 'bg-orange-400/15 text-orange-400 border-orange-400/20',
  'operator': 'bg-blue-400/15 text-blue-400 border-blue-400/20',
  'content-manager': 'bg-emerald-400/15 text-emerald-400 border-emerald-400/20',
  'viewer': 'bg-slate-400/15 text-slate-400 border-slate-400/20',
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  active: <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />,
  pending: <Clock className="w-3.5 h-3.5 text-amber-400" />,
  inactive: <XCircle className="w-3.5 h-3.5 text-slate-400" />,
};

const columnHelper = createColumnHelper<User>();

export function UserManagement() {
  const [search, setSearch] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showPermissions, setShowPermissions] = useState(false);
  const [showJsonImport, setShowJsonImport] = useState(false);
  const [jsonInput, setJsonInput] = useState('');

  const filteredUsers = useMemo(() => {
    if (!search) return MOCK_USERS;
    const q = search.toLowerCase();
    return MOCK_USERS.filter((u) => u.email.toLowerCase().includes(q) || u.fullName.toLowerCase().includes(q) || u.role.includes(q));
  }, [search]);

  const columns = useMemo(() => [
    columnHelper.display({
      id: 'user',
      header: 'User',
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {row.original.fullName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-[rgb(var(--text-primary))]">{row.original.fullName}</p>
            <p className="text-xs text-[rgb(var(--text-secondary))]">{row.original.email}</p>
          </div>
        </div>
      ),
    }),
    columnHelper.accessor('role', {
      header: 'Role',
      cell: (info) => (
        <span className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-semibold border capitalize', ROLE_STYLES[info.getValue()])}>
          {info.getValue().replace('-', ' ')}
        </span>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => (
        <div className="flex items-center gap-1.5">
          {STATUS_ICONS[info.getValue()]}
          <span className="text-xs text-[rgb(var(--text-secondary))] capitalize">{info.getValue()}</span>
        </div>
      ),
    }),
    columnHelper.accessor('mfaEnabled', {
      header: 'MFA',
      cell: (info) => (
        <span className={cn('flex items-center gap-1 text-xs', info.getValue() ? 'text-emerald-400' : 'text-[rgb(var(--text-muted))]')}>
          <KeyRound className="w-3 h-3" />
          {info.getValue() ? 'Enabled' : 'Disabled'}
        </span>
      ),
    }),
    columnHelper.accessor('department', {
      header: 'Department',
      cell: (info) => <span className="text-xs text-[rgb(var(--text-secondary))]">{info.getValue() ?? '—'}</span>,
    }),
    columnHelper.accessor('lastLoginAt', {
      header: 'Last Login',
      cell: (info) => (
        <span className="text-xs text-[rgb(var(--text-muted))]">
          {info.getValue() ? formatRelative(info.getValue()!) : 'Never'}
        </span>
      ),
    }),
    columnHelper.display({
      id: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => { setSelectedUser(row.original); setShowPermissions(true); }}
            className="p-1.5 rounded hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors"
            title="Edit permissions"
          >
            <Shield className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    }),
  ], []);

  const table = useReactTable({
    data: filteredUsers,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });

  const handleExport = () => {
    const data = JSON.stringify(MOCK_USERS, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rgp-users.json';
    a.click();
    toast.success('Users exported to JSON');
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) throw new Error('Expected array');
      toast.success(`${parsed.length} users imported successfully`);
      setShowJsonImport(false);
      setJsonInput('');
    } catch {
      toast.error('Invalid JSON format');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">User Management</h1>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">{MOCK_USERS.length} users · {MOCK_USERS.filter((u) => u.status === 'active').length} active</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowJsonImport(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            <Upload className="w-4 h-4" /> Import
          </button>
          <button onClick={handleExport} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[rgb(var(--accent))] text-white text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" /> Add User
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-muted))]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className={cn('w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors')}
        />
      </div>

      {/* Table */}
      <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-[rgb(var(--border-color))]">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      className="text-left px-4 py-3 text-xs font-medium text-[rgb(var(--text-secondary))] whitespace-nowrap"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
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
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[rgb(var(--border-color))]">
          <span className="text-xs text-[rgb(var(--text-secondary))]">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="px-3 py-1.5 rounded-lg text-xs border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Previous
            </button>
            <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="px-3 py-1.5 rounded-lg text-xs border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Permissions Modal */}
      {showPermissions && selectedUser && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setShowPermissions(false)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--border-color))]">
              <div>
                <h2 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Permissions — {selectedUser.fullName}</h2>
                <p className="text-xs text-[rgb(var(--text-secondary))] mt-0.5">{selectedUser.email}</p>
              </div>
              <button onClick={() => setShowPermissions(false)} className="text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors">✕</button>
            </div>
            <div className="p-5 overflow-auto max-h-[60vh]">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr>
                      <th className="text-left py-2 text-[rgb(var(--text-muted))] font-medium pr-4">Resource</th>
                      {PERMISSIONS_ACTIONS.map((a) => (
                        <th key={a} className="text-center py-2 text-[rgb(var(--text-muted))] font-medium px-3 capitalize">{a}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PERMISSIONS_RESOURCES.map((resource) => {
                      const perm = selectedUser.permissions.find((p) => p.resource === resource);
                      return (
                        <tr key={resource} className="border-t border-[rgb(var(--border-color))]">
                          <td className="py-2.5 pr-4 text-sm font-medium text-[rgb(var(--text-primary))] capitalize">{resource}</td>
                          {PERMISSIONS_ACTIONS.map((action) => {
                            const has = perm?.actions.includes(action) ?? false;
                            return (
                              <td key={action} className="py-2.5 px-3 text-center">
                                <div className={cn(
                                  'w-5 h-5 rounded mx-auto flex items-center justify-center',
                                  has ? 'bg-[rgb(var(--accent)/0.15)]' : 'bg-[rgb(var(--surface-elevated))]'
                                )}>
                                  {has ? (
                                    <ShieldCheck className="w-3 h-3 text-[rgb(var(--accent))]" />
                                  ) : (
                                    <ShieldX className="w-3 h-3 text-[rgb(var(--text-muted))]" />
                                  )}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-[rgb(var(--border-color))] flex justify-end gap-2">
              <button onClick={() => setShowPermissions(false)} className="px-4 py-2 rounded-lg text-sm border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
                Close
              </button>
              <button onClick={() => { setShowPermissions(false); toast.success('Permissions updated'); }} className="px-4 py-2 rounded-lg text-sm bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-opacity">
                Save Permissions
              </button>
            </div>
          </div>
        </>
      )}

      {/* JSON Import Modal */}
      {showJsonImport && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setShowJsonImport(false)} />
          <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--border-color))]">
              <h2 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Import Users (JSON)</h2>
              <button onClick={() => setShowJsonImport(false)} className="text-xs text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))]">✕</button>
            </div>
            <div className="p-5">
              <p className="text-xs text-[rgb(var(--text-secondary))] mb-3">Paste a JSON array of user objects to import.</p>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                rows={8}
                placeholder='[{"email": "user@example.com", "fullName": "...", "role": "viewer", ...}]'
                className={cn('w-full px-3 py-2 rounded-lg text-xs font-mono bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none focus:border-[rgb(var(--accent))] transition-colors resize-none')}
              />
            </div>
            <div className="px-5 py-4 border-t border-[rgb(var(--border-color))] flex justify-end gap-2">
              <button onClick={() => setShowJsonImport(false)} className="px-4 py-2 rounded-lg text-sm border border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors">
                Cancel
              </button>
              <button onClick={handleImport} disabled={!jsonInput.trim()} className="px-4 py-2 rounded-lg text-sm bg-[rgb(var(--accent))] text-white hover:opacity-90 disabled:opacity-50 transition-opacity">
                Import Users
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
