import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { LanguageProvider } from './contexts/LanguageContext.jsx';

import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SoilAnalysis from './pages/SoilAnalysis.jsx';
import Weather from './pages/Weather.jsx';
import Market from './pages/Market.jsx';
import Recommendations from './pages/Recommendations.jsx';
import DiseaseDetection from './pages/DiseaseDetection.jsx';
import VoiceAssistant from './pages/VoiceAssistant.jsx';
import Profile from './pages/Profile.jsx';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Navbar />
              <main className="main-content">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/soil" element={<SoilAnalysis />} />
                  <Route path="/weather" element={<Weather />} />
                  <Route path="/market" element={<Market />} />
                  <Route path="/recommendations" element={<Recommendations />} />
                  <Route path="/disease" element={<DiseaseDetection />} />
                  <Route path="/voice" element={<VoiceAssistant />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>
              <Toaster position="top-right" />
            </div>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
