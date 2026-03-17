import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import StudentHome from './StudentHome';
import StudentTest from './StudentTest';
import StudentChatbot from './StudentChatbot';
import StudentForum from './StudentForum';
import StudentAnalytics from './StudentAnalytics';

const navItems = [
  { path: '/student', label: 'Dashboard', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> },
  { path: '/student/test', label: 'My Tests', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg> },
  { path: '/student/analytics', label: 'My Progress', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { path: '/student/forum', label: 'Forum', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
  { path: '/student/chatbot', label: 'EduBuddy AI', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg> },
];

export default function StudentDashboard() {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar portalColor="#06b6d4" portalName="Student Portal" items={navItems} />
      <div className="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route index element={<StudentHome />} />
          <Route path="test" element={<StudentTest />} />
          <Route path="analytics" element={<StudentAnalytics />} />
          <Route path="forum" element={<StudentForum />} />
          <Route path="chatbot" element={<StudentChatbot />} />
        </Routes>
      </div>
    </div>
  );
}
