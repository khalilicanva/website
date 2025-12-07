import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Post from './pages/Post';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CraneDetail from './pages/CraneDetail';
import { Language, User } from './types';

// Mock Auth
const MOCK_USER: User = {
    id: 'u1',
    name: 'Ali Rezaei',
    email: 'ali@jarsari.com',
    role: 'dealer'
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);

  // Function to simulate login
  const login = () => setUser(MOCK_USER);
  const logout = () => setUser(null);

  return (
    <HashRouter>
      <Layout language={language} setLanguage={setLanguage} user={user} logout={logout}>
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/browse" element={<Browse language={language} />} />
          <Route path="/crane/:id" element={<CraneDetail language={language} />} />
          <Route path="/post" element={
            user ? <Post language={language} user={user} /> : <Navigate to="/login" />
          } />
          <Route path="/dashboard" element={
            user ? <Dashboard language={language} user={user} /> : <Navigate to="/login" />
          } />
          <Route path="/login" element={<Login language={language} onLogin={login} />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
