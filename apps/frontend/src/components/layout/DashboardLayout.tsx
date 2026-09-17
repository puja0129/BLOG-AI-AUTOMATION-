'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// ── Navigation Items ──────────────────────────────────────────────────────────
const workspaceNav = [
  { label: 'Dashboard',        href: '/dashboard',         icon: '⊞' },
  { label: 'Content Calendar', href: '/calendar',          icon: '📅' },
  { label: 'My Blogs',         href: '/blogs',             icon: '◎' },
  { label: 'New Blog',         href: '/blogs/new',         icon: '✦' },
  { label: 'Blog Editor',      href: '/editor',            icon: '✏' },
];

const studioNav = [
  { label: 'Smart Image Studio',     href: '/media',           icon: '🖼' },
  { label: 'Content Briefs',         href: '/brief',           icon: '📋' },
  { label: 'Knowledge Base & RAG',   href: '/knowledge',       icon: '📚' },
  { label: 'Content Planner',        href: '/planner',         icon: '🗺' },
  { label: 'Content Checker',        href: '/content-checker', icon: '◆' },
  { label: 'Schema & CTR Studio',    href: '/schemas',         icon: '⚙' },
  { label: 'SEO Analyzer',           href: '/seo',             icon: '◈' },
  { label: 'Keywords & Clusters',    href: '/keywords',        icon: '◇' },
  { label: 'Repurposing Studio',     href: '/repurpose',       icon: '⚡' },
  { label: 'Workflows',              href: '/workflows',       icon: '⟳' },
  { label: 'Publishing Hub',         href: '/publishing',      icon: '⬆' },
];

const growthNav = [
  { label: 'Content Refresh',   href: '/content-refresh', icon: '↻' },
  { label: 'Multi-Website',     href: '/websites',        icon: '🌐' },
  { label: 'Analytics & ROI',   href: '/analytics',       icon: '▲' },
];

const adminNav = [
  { label: 'Queue Monitor',  href: '/queues',   icon: '≡' },
  { label: 'System Health',  href: '/health',   icon: '♥' },
  { label: 'Prompt Engine',  href: '/prompts',  icon: '⚙' },
  { label: 'Settings',       href: '/settings', icon: '⊕' },
];

// ── Nav Item ──────────────────────────────────────────────────────────────────
function NavItem({
  href,
  label,
  icon,
  onNavigate,
}: {
  href: string;
  label: string;
  icon: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (href !== '/dashboard' && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={`nav-item ${isActive ? 'active' : ''}`}
      onClick={onNavigate}
    >
      <span style={{ fontSize: 13, opacity: isActive ? 1 : 0.65, flexShrink: 0 }}>
        {icon}
      </span>
      <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      {isActive && <span className="nav-active-dot" />}
    </Link>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({
  user,
  isOpen,
  onClose,
}: {
  user: any;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [selectedSite, setSelectedSite] = useState('Acme Tech Global (US)');

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`app-sidebar-backdrop ${isOpen ? 'visible' : ''}`}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={`app-sidebar ${isOpen ? 'drawer-open' : ''}`}
        id="app-sidebar"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <div
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <div>
              <div className="sidebar-logo-mark">BlogAI Studio</div>
              <div className="sidebar-logo-sub">Content Intelligence & SaaS</div>
            </div>
          </div>
        </div>

        {/* Website Switcher */}
        <div style={{ padding: '0 var(--space-4)', marginBottom: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
          <div
            style={{
              background: 'var(--color-cream-warm)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border)',
              padding: '7px 10px',
            }}
          >
            <span
              style={{
                display: 'block',
                fontSize: 10,
                color: 'var(--color-text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: 3,
                fontWeight: 600,
              }}
            >
              Active Brand
            </span>
            <select
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                outline: 'none',
                padding: 0,
                width: '100%',
                fontFamily: 'var(--font-ui)',
              }}
              value={selectedSite}
              onChange={(e) => setSelectedSite(e.target.value)}
            >
              <option value="Acme Tech Global (US)">Acme Tech Global (US)</option>
              <option value="Acme Bharat & Gujarat Hub">Acme Bharat & Gujarat Hub</option>
              <option value="Acme Growth Labs (EU)">Acme Growth Labs (EU)</option>
            </select>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Workspace</div>
          {workspaceNav.map((item) => (
            <NavItem key={item.href} {...item} onNavigate={onClose} />
          ))}

          <div className="sidebar-section-label" style={{ marginTop: 'var(--space-2)' }}>
            Content Studio & AI
          </div>
          {studioNav.map((item) => (
            <NavItem key={item.href} {...item} onNavigate={onClose} />
          ))}

          <div className="sidebar-section-label" style={{ marginTop: 'var(--space-2)' }}>
            Growth & Operations
          </div>
          {growthNav.map((item) => (
            <NavItem key={item.href} {...item} onNavigate={onClose} />
          ))}

          <div className="sidebar-section-label" style={{ marginTop: 'var(--space-2)' }}>
            Admin & Infrastructure
          </div>
          {adminNav.map((item) => (
            <NavItem key={item.href} {...item} onNavigate={onClose} />
          ))}
        </nav>

        {/* User Footer */}
        {user && (
          <div
            style={{
              padding: 'var(--space-3) var(--space-4)',
              borderTop: '1px solid var(--color-border-soft)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              background: 'var(--surface-sidebar)',
              flexShrink: 0,
            }}
          >
            <div className="avatar" style={{ width: 32, height: 32, fontSize: 12, border: 'none' }}>
              {user.firstName?.[0]}
              {user.lastName?.[0]}
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {user.firstName} {user.lastName}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: 'var(--color-text-muted)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  textTransform: 'capitalize',
                }}
              >
                {user.role?.toLowerCase()}
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

// ── Topbar ────────────────────────────────────────────────────────────────────
function Topbar({
  title,
  actions,
  sidebarOpen,
  onToggleSidebar,
}: {
  title: string;
  actions?: React.ReactNode;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const u = localStorage.getItem('blogai_user');
    if (u) setUser(JSON.parse(u));
  }, []);

  const handleLogout = () => {
    document.cookie = 'blogai_token=; max-age=0; path=/';
    localStorage.removeItem('blogai_refresh');
    localStorage.removeItem('blogai_user');
    router.push('/login');
  };

  return (
    <header className="app-topbar">
      {/* Hamburger (mobile only) */}
      <button
        id="hamburger-btn"
        className="hamburger-btn"
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={sidebarOpen}
        aria-controls="app-sidebar"
      >
        <div className={`hamburger-icon ${sidebarOpen ? 'open' : ''}`}>
          <span />
          <span />
          <span />
        </div>
      </button>

      {/* Mobile logo (hidden on desktop) */}
      <span className="topbar-mobile-logo">BlogAI</span>

      {/* Page title (desktop) */}
      <span className="topbar-title">{title}</span>

      {/* Actions */}
      <div className="topbar-actions">
        {actions}
        <button
          id="notification-btn"
          className="notification-btn"
          title="Notifications"
          aria-label="Notifications"
        >
          <span style={{ fontSize: 15 }}>🔔</span>
        </button>
        <div
          className="avatar"
          onClick={handleLogout}
          title="Click to logout"
          role="button"
          tabIndex={0}
          aria-label="Logout"
          onKeyDown={(e) => e.key === 'Enter' && handleLogout()}
        >
          {user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}` : '?'}
        </div>
      </div>
    </header>
  );
}

// ── DashboardLayout ───────────────────────────────────────────────────────────
export default function DashboardLayout({
  children,
  title = 'Dashboard',
  actions,
}: {
  children: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Auth check & user load
  useEffect(() => {
    setMounted(true);
    const u = localStorage.getItem('blogai_user');
    const token = document.cookie.includes('blogai_token');
    if (!token && !u) {
      router.push('/login');
      return;
    }
    if (u) setUser(JSON.parse(u));
  }, [router]);

  // Close sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Body scroll lock when drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.classList.add('sidebar-lock');
    } else {
      document.body.classList.remove('sidebar-lock');
    }
    return () => {
      document.body.classList.remove('sidebar-lock');
    };
  }, [sidebarOpen]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    },
    [sidebarOpen],
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  // Loading state
  if (!mounted) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: 'var(--surface-app)',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}
      >
        <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
          Loading workspace…
        </span>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar user={user} isOpen={sidebarOpen} onClose={closeSidebar} />
      <main className="app-main">
        <Topbar
          title={title}
          actions={actions}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
        />
        <div className="app-content page-enter">{children}</div>
      </main>
    </div>
  );
}
