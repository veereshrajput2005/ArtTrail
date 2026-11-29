import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Shell } from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Auth from './pages/Auth';
import Artwork from './pages/Artwork';
import Dashboard from './pages/Dashboard';
import Submit from './pages/Submit';
import Admin from './pages/Admin';
import Museum from './pages/Museum';
import { Privacy, Terms } from './pages/Legal';
import './style.css';

function Guard({ children, admin = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="route-loading">Opening your ArtTrail space…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  if (!admin && user.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}

function NotFound() {
  return <div className="page-wrap empty-state page-shell not-found"><span>404 / OFF THE WALL</span><h1>Nothing hanging here.</h1><p>This page isn't part of the collection yet.</p><Link to="/" className="button button-primary">Back to ArtTrail <ArrowUpRight size={16} /></Link></div>;
}

function App() {
  return <AuthProvider><BrowserRouter><Shell><Routes><Route path="/" element={<Home />} /><Route path="/gallery" element={<Gallery />} /><Route path="/museum" element={<Museum />} /><Route path="/artwork/:id" element={<Artwork />} /><Route path="/login" element={<Auth />} /><Route path="/register" element={<Auth mode="register" />} /><Route path="/dashboard" element={<Guard><Dashboard /></Guard>} /><Route path="/submit" element={<Guard><Submit /></Guard>} /><Route path="/admin" element={<Guard admin><Admin /></Guard>} /><Route path="/privacy" element={<Privacy />} /><Route path="/terms" element={<Terms />} /><Route path="*" element={<NotFound />} /></Routes></Shell></BrowserRouter></AuthProvider>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
