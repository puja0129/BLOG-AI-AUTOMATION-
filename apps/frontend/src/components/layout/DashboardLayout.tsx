'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// ── Navigation Items ──────────────────────────────────────────────────────────
const workspaceNav = [
  { label: 'Dashboard', href: '/dashboard', icon: '⊞' },
  { label: 'Content Calendar', href: '/calendar', icon: '📅' },
  { label: 'My Blogs', href: '/blogs', icon: '◎' },
  { label: 'New Blog', href: '/blogs/new', icon: '✦' },
  { label: 'Blog Editor', href: '/editor', icon: '✏' },
];

const studioNav = [
  { label: 'Smart Image Studio', href: '/media', icon: '🖼' },
  { label: 'Content Briefs', href: '/brief', icon: '📋' },
  { label: 'Knowledge Base & RAG', href: '/knowledge', icon: '📚' },
  { label: 'Content Planner', href: '/planner', icon: '🗺' },
  { label: 'Content Checker', href: '/content-checker', icon: '◆' },
  { label: 'Schema & CTR Studio', href: '/schemas', icon: '⚙' },
  { label: 'SEO Analyzer', href: '/seo', icon: '◈' },
  { label: 'Keywords & Clusters', href: '/keywords', icon: '◇' },
  { label: 'Repurposing Studio', href: '/repurpose', icon: '⚡' },
  { label: 'Workflows', href: '/workflows', icon: '⟳' },
  { label: 'Publishing Hub', href: '/publishing', icon: '⬆' },
];

const growthNav = [
  { label: 'Content Refresh', href: '/content-refresh', icon: '↻' },
  { label: 'Multi-Website', href: '/websites', icon: '🌐' },
  { label: 'Analytics & ROI', href: '/analytics', icon: '▲' },
];

const adminNav = [
  { label: 'Queue Monitor', href: '/queues', icon: '≡' },
  { label: 'System Health', href: '/health', icon: '♥' },
  { label: 'Prompt Engine', href: '/prompts', icon: '⚙' },
  { label: 'Settings', href: '/settings', icon: '⊕' },
];

function NavItem({ href, label, icon }: { href: string; label: string; icon: string }) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== '/dashboard' && pathname?.startsWith(href));

  return (
    <Link href={href} className={`nav-item ${isActive ? 'active' : ''}`}>
      <span style={{ fontSize: 14, opacity: isActive ? 1 : 0.7 }}>{icon}</span>
      <span>{label}</span>
      {isActive && (
        <span style={{
          marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%',
          background: 'var(--color-sage-primary)',
        }} />
      )}
    </Link>
  );
}

function Sidebar({ user }: { user: any }) {
  const [selectedSite, setSelectedSite] = useState('Acme Tech Global (US)');

  return (
    <aside className="app-sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">BlogAI Studio</div>
        <div className="sidebar-logo-sub">Content Intelligence & SaaS</div>
      </div>

      {/* Website Switcher Dropdown (Req 67) */}
      <div style={{ padding: '0 var(--space-4)', marginBottom: 'var(--space-3)' }}>
        <div style={{
          background: 'var(--color-cream-warm)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--color-taupe-warm)',
          padding: '6px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}>
          <span style={{ fontSize: 10, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Active Brand Website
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
      <nav className="sidebar-nav" style={{ flex: 1, overflowY: 'auto', paddingBottom: 'var(--space-6)' }}>
        <div className="sidebar-section-label">Workspace</div>
        {workspaceNav.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}

        <div className="sidebar-section-label" style={{ marginTop: 'var(--space-4)' }}>
          Content Studio & AI
        </div>
        {studioNav.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}

        <div className="sidebar-section-label" style={{ marginTop: 'var(--space-4)' }}>
          Growth & Operations
        </div>
        {growthNav.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}

        <div className="sidebar-section-label" style={{ marginTop: 'var(--space-4)' }}>
          Admin & Infrastructure
        </div>
        {adminNav.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>

      {/* User Footer */}
      {user && (
        <div style={{
          padding: 'var(--space-4) var(--space-5)',
          borderTop: '1px solid var(--color-border-soft)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          background: 'var(--surface-sidebar)',
        }}>
          <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{
              fontSize: 'var(--text-sm)', fontWeight: 600,
              color: 'var(--color-text-primary)', overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user.firstName} {user.lastName}
            </div>
            <div style={{
              fontSize: 10, color: 'var(--color-text-muted)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user.role}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function Topbar({ title, actions }: { title: string; actions?: React.ReactNode }) {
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
      <span className="topbar-title">{title}</span>
      <div className="topbar-actions">
        {actions}
        <button id="notification-btn" className="notification-btn" title="Notifications">
          <span style={{ fontSize: 16 }}>🔔</span>
        </button>
        <div className="avatar" onClick={handleLogout} title="Click to logout">
          {user ? `${user.firstName?.[0]}${user.lastName?.[0]}` : '?'}
        </div>
      </div>
    </header>
  );
}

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
  const [user, setUser] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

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

  if (!mounted) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: 'var(--surface-app)',
      }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar user={user} />
      <main className="app-main">
        <Topbar title={title} actions={actions} />
        <div className="app-content page-enter">
          {children}
        </div>
      </main>
    </div>
  );
}
