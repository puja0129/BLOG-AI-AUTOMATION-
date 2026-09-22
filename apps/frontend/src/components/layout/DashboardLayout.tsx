'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

// ── SVG Icons (consistent 18×18, stroke-based Lucide style) ──────────────────
const Icons: Record<string, React.FC<{ size?: number }>> = {
  dashboard: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  calendar: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  ),
  blogs: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  newBlog: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/><line x1="9" y1="3" x2="9" y2="3"/>
    </svg>
  ),
  editor: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  media: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
    </svg>
  ),
  brief: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/>
    </svg>
  ),
  knowledge: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  planner: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
    </svg>
  ),
  checker: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  schemas: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
    </svg>
  ),
  seo: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  keywords: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  repurpose: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
    </svg>
  ),
  workflows: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/>
      <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"/>
    </svg>
  ),
  publishing: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
  ),
  refresh: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
  ),
  websites: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  analytics: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  queues: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  ),
  health: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  prompts: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  settings: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  bell: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  logout: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  ),
  user: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  sun: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  ),
  moon: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  ),
};

// ── Navigation Items ──────────────────────────────────────────────────────────
const workspaceNav = [
  { label: 'Dashboard',        href: '/dashboard',         iconKey: 'dashboard' },
  { label: 'Content Calendar', href: '/calendar',          iconKey: 'calendar' },
  { label: 'My Blogs',         href: '/blogs',             iconKey: 'blogs' },
  { label: 'New Blog',         href: '/blogs/new',         iconKey: 'newBlog' },
  { label: 'Blog Editor',      href: '/editor',            iconKey: 'editor' },
];

const studioNav = [
  { label: 'Smart Image Studio',     href: '/media',           iconKey: 'media' },
  { label: 'Content Briefs',         href: '/brief',           iconKey: 'brief' },
  { label: 'Knowledge Base & RAG',   href: '/knowledge',       iconKey: 'knowledge' },
  { label: 'Content Planner',        href: '/planner',         iconKey: 'planner' },
  { label: 'Content Checker',        href: '/content-checker', iconKey: 'checker' },
  { label: 'Schema & CTR Studio',    href: '/schemas',         iconKey: 'schemas' },
  { label: 'SEO Analyzer',           href: '/seo',             iconKey: 'seo' },
  { label: 'Keywords & Clusters',    href: '/keywords',        iconKey: 'keywords' },
  { label: 'Repurposing Studio',     href: '/repurpose',       iconKey: 'repurpose' },
  { label: 'Workflows',              href: '/workflows',       iconKey: 'workflows' },
  { label: 'Publishing Hub',         href: '/publishing',      iconKey: 'publishing' },
];

const growthNav = [
  { label: 'Content Refresh',   href: '/content-refresh', iconKey: 'refresh' },
  { label: 'Multi-Website',     href: '/websites',        iconKey: 'websites' },
  { label: 'Analytics & ROI',   href: '/analytics',       iconKey: 'analytics' },
];

const adminNav = [
  { label: 'Queue Monitor',  href: '/queues',   iconKey: 'queues' },
  { label: 'System Health',  href: '/health',   iconKey: 'health' },
  { label: 'Prompt Engine',  href: '/prompts',  iconKey: 'prompts' },
  { label: 'Settings',       href: '/settings', iconKey: 'settings' },
];

// ── Nav Item ──────────────────────────────────────────────────────────────────
function NavItem({
  href,
  label,
  iconKey,
  onNavigate,
}: {
  href: string;
  label: string;
  iconKey: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (href !== '/dashboard' && href !== '/blogs' && pathname?.startsWith(href)) ||
    (href === '/blogs' && (pathname === '/blogs' || pathname?.startsWith('/blogs/')));

  const IconComp = Icons[iconKey] || Icons.settings;

  return (
    <Link
      href={href}
      className={`nav-item ${isActive ? 'active' : ''}`}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className="nav-icon" aria-hidden="true">
        <IconComp size={15} />
      </span>
      <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {label}
      </span>
      {isActive && <span className="nav-active-dot" aria-hidden="true" />}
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

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('blogai_active_brand');
      if (saved) setSelectedSite(saved);
    }
  }, []);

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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
              onChange={(e) => {
                setSelectedSite(e.target.value);
                if (typeof window !== 'undefined') {
                  localStorage.setItem('blogai_active_brand', e.target.value);
                }
              }}
              aria-label="Switch active brand"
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
        <div
          style={{
            padding: 'var(--space-3) var(--space-4)',
            borderTop: '1px solid var(--color-border-soft)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            background: 'var(--surface-sidebar)',
            flexShrink: 0,
            minHeight: 56,
          }}
        >
          {user ? (
            <>
              <div className="avatar" style={{ width: 32, height: 32, fontSize: 12, border: 'none', flexShrink: 0 }}>
                {user.firstName?.[0] || 'U'}
                {user.lastName?.[0] || ''}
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
                  {user.role?.toLowerCase() || 'Team Member'}
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', opacity: 0.6 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-border-soft)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ width: '65%', height: 11, background: 'var(--color-border-soft)', borderRadius: 4, marginBottom: 4 }} />
                <div style={{ width: '40%', height: 9, background: 'var(--color-border-soft)', borderRadius: 4 }} />
              </div>
            </div>
          )}
        </div>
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const u = localStorage.getItem('blogai_user');
    if (u) setUser(JSON.parse(u));
    // Read the theme already set by the anti-flash script
    const current = (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'light';
    setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('blogai_theme', next);
  };

  // Close user dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    if (dropdownOpen || notifOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dropdownOpen, notifOpen]);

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

      {/* Mobile logo */}
      <span className="topbar-mobile-logo">BlogAI</span>

      {/* Page title */}
      <span className="topbar-title">{title}</span>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Actions */}
      <div className="topbar-actions">
        {actions}

        {/* Theme Toggle */}
        <button
          id="theme-toggle-btn"
          className="notification-btn theme-toggle-btn"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'light' ? <Icons.moon size={17} /> : <Icons.sun size={17} />}
        </button>

        {/* Notification Bell */}
        <div className="user-menu-wrap" ref={notifRef}>
          <button
            id="notification-btn"
            className="notification-btn"
            title="Notifications"
            aria-label="View notifications"
            aria-haspopup="true"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((o) => !o)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Icons.bell size={17} />
          </button>

          {notifOpen && (
            <div className="notification-dropdown" role="dialog" aria-label="Notifications">
              <div className="notification-dropdown-header">
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  Notifications
                </span>
                <span className="badge badge-cream" style={{ fontSize: 'var(--text-xs)' }}>0 new</span>
              </div>
              <div className="notification-empty">
                <div style={{ fontSize: 32, marginBottom: 'var(--space-2)', opacity: 0.3 }}>🔔</div>
                You&apos;re all caught up
              </div>
            </div>
          )}
        </div>

        {/* User Avatar + Dropdown */}
        <div className="user-menu-wrap" ref={dropdownRef}>
          <div
            className="avatar"
            onClick={() => setDropdownOpen((o) => !o)}
            title="Account menu"
            role="button"
            tabIndex={0}
            aria-label="Open account menu"
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
            onKeyDown={(e) => e.key === 'Enter' && setDropdownOpen((o) => !o)}
            style={{ cursor: 'pointer' }}
          >
            {user ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}` : '?'}
          </div>

          {dropdownOpen && (
            <div className="user-dropdown" role="menu">
              {/* User info header */}
              <div className="user-dropdown-header">
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 2 }}>
                  {user?.email || 'No email'}
                </div>
              </div>

              <button
                className="user-dropdown-item"
                role="menuitem"
                onClick={() => { setDropdownOpen(false); router.push('/settings'); }}
              >
                <Icons.user size={14} />
                <span>Account Settings</span>
              </button>

              <button
                className="user-dropdown-item danger"
                role="menuitem"
                onClick={() => { setDropdownOpen(false); handleLogout(); }}
              >
                <Icons.logout size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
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
