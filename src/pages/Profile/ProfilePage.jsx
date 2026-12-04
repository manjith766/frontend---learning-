import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Play, Trash2, Save, Flame, BookOpen, Trophy, FolderKanban } from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import { useApp } from '../../context/AppContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    updateProfile,
    courseProgress,
    completedLessons,
    solvedChallenges,
    completedProjects,
    savedProjects,
    loadIntoPlayground,
    deleteSavedProject,
  } = useApp();

  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [bio, setBio] = useState(user.bio);
  const [editorFontSize, setEditorFontSize] = useState(user.editorFontSize || 14);
  const [autoRun, setAutoRun] = useState(user.autoRun ?? true);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || user.name,
      role: role.trim() || user.role,
      bio: bio.trim(),
      editorFontSize: Number(editorFontSize),
      autoRun,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header Card */}
        <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] flex items-center justify-center text-xl font-bold text-white shrink-0">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#F8FAFC]">{user.name}</h1>
              <p className="text-sm text-[#94A3B8]">
                {user.role} · {user.email}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge tone="warning">
                  <Flame className="w-3 h-3" /> {user.streakDays}d Streak
                </Badge>
                <Badge tone="purple">Joined {user.joinedAt}</Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
              <BookOpen className="w-4 h-4 text-[#8B5CF6] mx-auto mb-1" />
              <p className="text-lg font-bold text-[#F8FAFC]">{completedLessons.length}</p>
              <span className="text-[11px] text-[#94A3B8]">Lessons</span>
            </div>
            <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
              <Trophy className="w-4 h-4 text-[#3B82F6] mx-auto mb-1" />
              <p className="text-lg font-bold text-[#F8FAFC]">{solvedChallenges.length}</p>
              <span className="text-[11px] text-[#94A3B8]">Challenges</span>
            </div>
            <div className="p-3 rounded-[10px] bg-[#111827] border border-[#273449]">
              <FolderKanban className="w-4 h-4 text-[#22C55E] mx-auto mb-1" />
              <p className="text-lg font-bold text-[#F8FAFC]">{completedProjects.length}</p>
              <span className="text-[11px] text-[#94A3B8]">Projects</span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Course Completion & Saved Projects */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="p-5 space-y-4">
              <h2 className="text-base font-semibold text-[#F8FAFC]">Course Completion</h2>
              <div className="space-y-4">
                {courseProgress.map((c) => (
                  <div key={c.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F8FAFC]">{c.fullTitle}</span>
                      <span className="text-[#94A3B8]">
                        {c.completed}/{c.total} ({c.percent}%)
                      </span>
                    </div>
                    <ProgressBar
                      value={c.completed}
                      max={c.total}
                      color={c.id === 'html' ? 'html' : c.id === 'css' ? 'css' : 'js'}
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#F8FAFC]">Saved Playground Projects</h2>
                <Badge tone="neutral">{savedProjects.length} saved</Badge>
              </div>
              {savedProjects.length === 0 ? (
                <p className="text-sm text-[#94A3B8]">No saved projects yet.</p>
              ) : (
                <div className="space-y-2.5">
                  {savedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-3.5 rounded-[10px] bg-[#111827] border border-[#273449] flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#F8FAFC]">{proj.title}</p>
                        <span className="text-xs text-[#94A3B8]">Updated {proj.updatedAt}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="xs"
                          variant="primary"
                          onClick={() => {
                            loadIntoPlayground({ projectId: proj.id, ...proj });
                            navigate('/playground');
                          }}
                        >
                          <Play className="w-3 h-3 fill-current" />
                          Open
                        </Button>
                        <Button
                          size="xs"
                          variant="danger"
                          onClick={() => deleteSavedProject(proj.id)}
                          aria-label={`Delete ${proj.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Account & IDE Settings */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#F8FAFC]">Account & IDE Settings</h2>
                <Award className="w-4 h-4 text-[#8B5CF6]" />
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <label htmlFor="prof-name" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                    Display Name
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-role" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                    Learning Track / Role
                  </label>
                  <input
                    id="prof-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-bio" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                    Bio
                  </label>
                  <textarea
                    id="prof-bio"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="prof-font" className="block text-xs font-medium text-[#94A3B8] mb-1.5">
                      Editor Font Size
                    </label>
                    <select
                      id="prof-font"
                      value={editorFontSize}
                      onChange={(e) => setEditorFontSize(Number(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-[#0B1020] border border-[#273449] rounded-[8px] text-[#F8FAFC]"
                    >
                      <option value={12}>12px</option>
                      <option value={13}>13px</option>
                      <option value={14}>14px (Default)</option>
                      <option value={16}>16px</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] bg-[#0B1020] border border-[#273449] text-xs text-[#F8FAFC] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoRun}
                        onChange={(e) => setAutoRun(e.target.checked)}
                        className="accent-[#8B5CF6]"
                      />
                      Playground Auto-Run
                    </label>
                  </div>
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  <Save className="w-4 h-4" />
                  Save Changes
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
