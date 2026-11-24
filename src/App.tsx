
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { StudySelector } from './pages/StudySelector';
import { ConsentForm } from './pages/ConsentForm';
import { AdminDashboard } from './pages/AdminDashboard';
import { Layout } from './components/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Front Page: Study Cards */}
          <Route path="/" element={<StudySelector />} />

          {/* p53 Consent Form */}
          <Route path="/study/p53" element={<ConsentForm />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
