import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import ToastContainer from './components/common/Toast';

import HomePage from './pages/Home/HomePage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import RoadmapPage from './pages/Roadmap/RoadmapPage';
import CurriculumPage from './pages/Curriculum/CurriculumPage';
import DailyLessonPage from './pages/Lesson/DailyLessonPage';
import TopicDetailPage from './pages/Topic/TopicDetailPage';
import PlaygroundPage from './pages/Playground/PlaygroundPage';
import ExercisesPage from './pages/Exercises/ExercisesPage';
import ChallengesPage from './pages/Challenges/ChallengesPage';
import QuizzesPage from './pages/Quizzes/QuizzesPage';
import ProjectsPage from './pages/Projects/ProjectsPage';
import ProjectWorkspacePage from './pages/Projects/ProjectWorkspacePage';
import InterviewPage from './pages/Interview/InterviewPage';
import NotesPage from './pages/Notes/NotesPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import SettingsPage from './pages/Settings/SettingsPage';

function AppRoutes() {
  const { toasts, dismissToast } = useApp();

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/curriculum" element={<CurriculumPage />} />
        <Route path="/day/:dayNumber" element={<DailyLessonPage />} />
        <Route path="/day/:dayNumber/:topicId" element={<TopicDetailPage />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="/challenges" element={<ChallengesPage />} />
        <Route path="/quizzes" element={<QuizzesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId" element={<ProjectWorkspacePage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
