'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  { value: 'bug', label: 'Bug Report' },
  { value: 'feature', label: 'Feature Request' },
  { value: 'general', label: 'General Feedback' },
  { value: 'performance', label: 'Performance Issue' },
  { value: 'ux', label: 'UI/UX Improvement' },
];

const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

export function FeedbackModal({ open, onClose }: FeedbackModalProps) {
  const [category, setCategory] = useState('bug');
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState('Medium');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMessage('');
      setCategory('bug');
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.18 }}
            className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
          >
            <div className="bg-[rgb(var(--surface))] border border-[rgb(var(--border-color))] rounded-2xl shadow-2xl overflow-hidden">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 px-8 gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle className="w-12 h-12 text-emerald-400" />
                  </motion.div>
                  <p className="text-lg font-semibold text-[rgb(var(--text-primary))]">Feedback sent!</p>
                  <p className="text-sm text-[rgb(var(--text-secondary))] text-center">Thank you for helping us improve the platform.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--border-color))]">
                    <h2 className="text-sm font-semibold text-[rgb(var(--text-primary))]">Send Feedback</h2>
                    <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-[rgb(var(--surface-elevated))] text-[rgb(var(--text-muted))] transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="px-5 py-4 space-y-4">
                    {/* Category */}
                    <div>
                      <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={cn(
                          'w-full px-3 py-2 rounded-lg text-sm',
                          'bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
                          'text-[rgb(var(--text-primary))] outline-none',
                          'focus:border-[rgb(var(--accent))] transition-colors'
                        )}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Severity (only for bugs) */}
                    {category === 'bug' && (
                      <div>
                        <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Severity</label>
                        <div className="flex gap-2">
                          {SEVERITIES.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setSeverity(s)}
                              className={cn(
                                'flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors',
                                severity === s
                                  ? 'border-[rgb(var(--accent))] bg-[rgb(var(--accent)/0.1)] text-[rgb(var(--accent))]'
                                  : 'border-[rgb(var(--border-color))] text-[rgb(var(--text-secondary))] hover:border-[rgb(var(--text-muted))]'
                              )}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1.5">Message</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your feedback in detail..."
                        rows={4}
                        required
                        minLength={20}
                        className={cn(
                          'w-full px-3 py-2 rounded-lg text-sm resize-none',
                          'bg-[rgb(var(--surface-elevated))] border border-[rgb(var(--border-color))]',
                          'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-muted))] outline-none',
                          'focus:border-[rgb(var(--accent))] transition-colors'
                        )}
                      />
                      <p className="text-[10px] text-[rgb(var(--text-muted))] mt-1">{message.length}/500 characters</p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[rgb(var(--border-color))] flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-lg text-sm text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--surface-elevated))] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={message.length < 20}
                      className={cn(
                        'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                        'bg-[rgb(var(--accent))] text-white hover:opacity-90',
                        'disabled:opacity-50 disabled:cursor-not-allowed'
                      )}
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send Feedback
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
