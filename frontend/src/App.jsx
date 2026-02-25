import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, GraduationCap, ClipboardCheck, Search, Bell, Settings, ChevronRight } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import TranscriptView from './pages/TranscriptView';
import MarksEntry from './pages/MarksEntry';
import SearchStudent from './pages/SearchStudent';
import NotificationsPanel from './components/NotificationsPanel';
import SettingsPanel from './components/SettingsPanel';

const NOTIFICATIONS_UNREAD = 3;

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ums-theme') || 'dark');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ums-theme', theme);
  }, [theme]);

  const handleThemeChange = (t) => setTheme(t);

  const handleSignOut = () => {
    setShowSettings(false);
    alert('You have been signed out. Refresh to log in again.');
  };

  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <nav className="sidebar">
          <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div style={{ background: 'var(--accent-primary)', padding: '0.5rem', borderRadius: '12px', display: 'flex' }}>
              <GraduationCap size={22} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '-0.02em' }}>UMS Core</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Academic Engine</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <NavLink to="/" icon={<LayoutDashboard size={19} />} label="Dashboard" />
            <NavLink to="/search" icon={<Search size={19} />} label="Student Search" />
            <NavLink to="/marks-entry" icon={<ClipboardCheck size={19} />} label="Marks Entry" />
          </div>

          <div style={{ marginTop: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '1rem', background: 'rgba(99,102,241,0.08)', borderRadius: '14px', border: '1px solid rgba(99,102,241,0.15)' }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(45deg, #6366f1, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>S</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Prof. Sakshi</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>Administrator</div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main View */}
        <main className="main-content">
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div>
              <h1 id="page-title" style={{ fontSize: '1.7rem' }}>University Performance Engine</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                Academic Year 2025-2026 &nbsp;·&nbsp; ❄️ Winter Term
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              {/* Notification Bell */}
              <button className="icon-btn" style={{ position: 'relative' }} onClick={() => { setShowNotifications(true); setShowSettings(false); }}>
                <Bell size={18} />
                {NOTIFICATIONS_UNREAD > 0 && (
                  <span style={{ position: 'absolute', top: -5, right: -5, width: 18, height: 18, background: 'var(--accent-primary)', borderRadius: '50%', fontSize: '0.6rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-dark)' }}>
                    {NOTIFICATIONS_UNREAD}
                  </span>
                )}
              </button>

              {/* Settings Gear */}
              <button className="icon-btn" onClick={() => { setShowSettings(true); setShowNotifications(false); }}>
                <Settings size={18} />
              </button>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/search" element={<SearchStudent />} />
            <Route path="/transcript/:id" element={<TranscriptView />} />
            <Route path="/marks-entry" element={<MarksEntry />} />
          </Routes>
        </main>

        {/* Panels */}
        {showNotifications && <NotificationsPanel onClose={() => setShowNotifications(false)} />}
        {showSettings && (
          <SettingsPanel
            onClose={() => setShowSettings(false)}
            theme={theme}
            onThemeChange={handleThemeChange}
            onSignOut={handleSignOut}
          />
        )}
      </div>
    </Router>
  );
}

function NavLink({ to, icon, label }) {
  const location = useLocation();
  const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
  return (
    <Link to={to} className="nav-link" style={{
      display: 'flex', alignItems: 'center', gap: '0.85rem',
      padding: '0.85rem 1rem', borderRadius: '12px', textDecoration: 'none',
      color: isActive ? 'white' : 'var(--text-secondary)',
      background: isActive ? 'rgba(99,102,241,0.15)' : 'transparent',
      borderLeft: isActive ? '3px solid var(--accent-primary)' : '3px solid transparent',
      transition: 'var(--transition-smooth)', fontWeight: isActive ? 600 : 400, fontSize: '0.9rem'
    }}>
      {icon}
      <span>{label}</span>
      {isActive && <ChevronRight size={15} style={{ marginLeft: 'auto' }} />}
    </Link>
  );
}

export default App;
