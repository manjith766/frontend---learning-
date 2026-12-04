import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, StickyNote, Save, ArrowRight, Trash2 } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { ALL_TOPICS, getTopicById } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export default function NotesPage() {
  const navigate = useNavigate();
  const { bookmarks, toggleBookmark, notes, saveNote } = useApp();
  const [selectedKey, setSelectedKey] = useState('general');
  const [draft, setDraft] = useState(notes.general?.content || '');

  const selectNoteTarget = (key) => {
    setSelectedKey(key);
    setDraft(notes[key]?.content || '');
  };

  const noteEntries = Object.entries(notes).filter(([, v]) => v?.content?.trim());

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">Notes &amp; Bookmarks</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Review bookmarked topics and manage personal study notes stored in your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bookmarked Topics */}
          <Card className="lg:col-span-5 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8FAFC] flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[#F59E0B]" />
                Bookmarked Topics ({bookmarks.length})
              </h2>
            </div>

            {bookmarks.length === 0 ? (
              <EmptyState
                icon={Bookmark}
                title="No bookmarks yet"
                description="Click the bookmark icon on any Daily Lesson or Topic page to pin it here for quick revision."
                action={
                  <Button size="sm" variant="primary" onClick={() => navigate('/day/1')}>
                    Explore Day 1
                  </Button>
                }
              />
            ) : (
              <div className="space-y-2.5">
                {bookmarks.map((tid) => {
                  const t = getTopicById(tid);
                  if (!t) return null;
                  return (
                    <div
                      key={tid}
                      className="p-3 rounded-[10px] bg-[#111827] border border-[#273449] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <Badge tone="purple">Day {t.dayNumber}</Badge>
                        <p className="text-sm font-medium text-[#F8FAFC] truncate mt-1">{t.title}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Button
                          size="xs"
                          variant="secondary"
                          onClick={() => navigate(`/day/${t.dayNumber}/${t.id}`)}
                        >
                          Open <ArrowRight className="w-3 h-3" />
                        </Button>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(t.id, t.title)}
                          className="p-1.5 text-[#94A3B8] hover:text-[#FCA5A5] cursor-pointer"
                          aria-label="Remove bookmark"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Personal Notes Editor */}
          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#F8FAFC] flex items-center gap-2">
                <StickyNote className="w-4 h-4 text-[#3B82F6]" />
                Personal Study Scratchpad
              </h2>
              <div className="flex items-center gap-2">
                <select
                  value={selectedKey}
                  onChange={(e) => selectNoteTarget(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC] max-w-[220px]"
                >
                  <option value="general">General Study Notes</option>
                  {ALL_TOPICS.slice(0, 40).map((t) => (
                    <option key={t.id} value={t.id}>
                      Day {t.dayNumber}: {t.title}
                    </option>
                  ))}
                </select>
                <Button size="xs" variant="primary" onClick={() => saveNote(selectedKey, draft)}>
                  <Save className="w-3.5 h-3.5" />
                  Save Note
                </Button>
              </div>
            </div>

            <textarea
              rows={10}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write code snippets, mental models, or interview reminders..."
              className="w-full p-3.5 rounded-[10px] bg-[#0B1020] border border-[#273449] text-sm text-[#F8FAFC] font-mono leading-relaxed focus:border-[#8B5CF6] focus:outline-none"
            />

            {noteEntries.length > 0 && (
              <div className="pt-3 border-t border-[#273449] space-y-2">
                <h3 className="text-xs font-semibold uppercase text-[#94A3B8]">
                  Saved Notes ({noteEntries.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {noteEntries.map(([k]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => selectNoteTarget(k)}
                      className={`px-2.5 py-1 rounded-[7px] text-xs border cursor-pointer ${
                        selectedKey === k
                          ? 'bg-[#8B5CF6]/20 border-[#8B5CF6] text-white'
                          : 'bg-[#111827] border-[#273449] text-[#94A3B8]'
                      }`}
                    >
                      {getTopicById(k)?.title || k}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
