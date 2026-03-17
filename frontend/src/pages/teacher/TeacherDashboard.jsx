import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import TeacherHome from './TeacherHome';
import TeacherTests from './TeacherTests';
import TeacherAnalytics from './TeacherAnalytics';
import TeacherDoubts from './TeacherDoubts';

const navItems = [
  { path: '/teacher', label: 'Dashboard', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> },
  { path: '/teacher/tests', label: 'Tests', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg> },
  { path: '/teacher/analytics', label: 'Analytics', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg> },
  { path: '/teacher/doubts', label: 'Doubts', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
];

export default function TeacherDashboard() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar portalColor="#8b5cf6" portalName="Teacher Portal" items={navItems} />
      <div className="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route index element={<TeacherHome />} />
          <Route path="tests" element={<TeacherTests />} />
          <Route path="analytics" element={<TeacherAnalytics />} />
          <Route path="doubts" element={<TeacherDoubts />} />
        </Routes>
      </div>
    </div>
  );
}
