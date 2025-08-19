import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import Playground from './pages/Playground';
import KnowledgeBase from './pages/KnowledgeBase';
import Chat from './pages/Chat';
import ApiKeys from './pages/ApiKeys';
import AuthPage from './pages/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { CreditProvider } from './context/CreditContext';

function App() {
  return (
    <AuthProvider>
      <CreditProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/login" element={<AuthPage />} />
                <Route path="/" element={<HomePage />} />
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
                  <Route path="/playground/:tool?" element={<Layout><Playground /></Layout>} />
                  <Route path="/knowledge" element={<Layout><KnowledgeBase /></Layout>} />
                  <Route path="/chat" element={<Layout><Chat /></Layout>} />
                  <Route path="/api-keys" element={<Layout><ApiKeys /></Layout>} />
                </Route>
              </Routes>
            </AnimatePresence>
          </div>
        </Router>
      </CreditProvider>
    </AuthProvider>
  );
}

export default App;