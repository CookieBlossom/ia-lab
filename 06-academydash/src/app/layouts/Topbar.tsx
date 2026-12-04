import { useState, useRef, useEffect } from 'react';
import type { KeyboardEvent } from 'react';

type TopbarProps = {
  onMenuClick: () => void;
  onGlobalSearch?: (query: string) => void;
};

export function Topbar({ onMenuClick, onGlobalSearch }: TopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [msgOpen, setMsgOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLButtonElement>(null);
  const msgRef = useRef<HTMLButtonElement>(null);

  // Cerrar dropdowns al hacer click fuera
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (msgRef.current && !msgRef.current.contains(e.target as Node)) setMsgOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleGlobalSearch = (value: string) => {
    setGlobalQuery(value);
    onGlobalSearch?.(value);
  };

  const handleKeyDown = (e: KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <header className="topbar">
      <button className="menu-btn" onClick={onMenuClick} aria-label="Open menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <div className="global-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="What do you want to find?"
          aria-label="Global search"
          value={globalQuery}
          onChange={(e) => handleGlobalSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && globalQuery.trim()) {
              // Aquí podrías disparar una búsqueda global real
              console.log('Global search:', globalQuery);
            }
          }}
        />
      </div>

      <div className="topbar-actions">
        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            ref={notifRef}
            className="icon-btn"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            aria-haspopup="true"
            onClick={() => setNotifOpen(!notifOpen)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="badge"></span>
          </button>
          {notifOpen && (
            <div className="dropdown" role="menu">
              <div className="dropdown-header">Notifications</div>
              <div className="dropdown-item">New student registered</div>
              <div className="dropdown-item">Exam schedule updated</div>
              <div className="dropdown-item">Attendance report ready</div>
            </div>
          )}
        </div>

        {/* Messages */}
        <div style={{ position: 'relative' }}>
          <button
            ref={msgRef}
            className="icon-btn"
            aria-label="Messages"
            aria-expanded={msgOpen}
            aria-haspopup="true"
            onClick={() => setMsgOpen(!msgOpen)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          {msgOpen && (
            <div className="dropdown" role="menu">
              <div className="dropdown-header">Messages</div>
              <div className="dropdown-item">No new messages</div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <div
            className="profile"
            tabIndex={0}
            role="button"
            aria-label="User profile menu"
            aria-expanded={profileOpen}
            aria-haspopup="true"
            onClick={() => setProfileOpen(!profileOpen)}
            onKeyDown={(e) => handleKeyDown(e, () => setProfileOpen(!profileOpen))}
          >
            <div className="avatar">PL</div>
            <div className="profile-info">
              <div className="profile-name">Priscilla Lily</div>
              <div className="profile-role">Admin</div>
            </div>
          </div>
          {profileOpen && (
            <div className="dropdown dropdown-right" role="menu">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item">Settings</div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-item">Logout</div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}