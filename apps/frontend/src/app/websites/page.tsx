'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface WebsiteItem {
  id: string;
  name: string;
  domain: string;
  industry: string;
  country: string;
  language: string;
  articlesCount: number;
  publishingStatus: 'CONNECTED' | 'NEEDS_AUTH';
  brandVoiceTone: string;
  geoContext?: string;
}

const mockWebsites: WebsiteItem[] = [
  {
    id: 'web-1',
    name: 'Acme Tech Global (US)',
    domain: 'blog.acme.io',
    industry: 'B2B SaaS & Developer Tools',
    country: 'United States',
    language: 'English (US)',
    articlesCount: 64,
    publishingStatus: 'CONNECTED',
    brandVoiceTone: 'Authoritative & Inspiring',
    geoContext: 'Global / North America',
  },
  {
    id: 'web-2',
    name: 'Acme Bharat & Gujarat Hub',
    domain: 'in.acme.io',
    industry: 'Enterprise Technology & Cleantech',
    country: 'India',
    language: 'English / Gujarati / Hindi',
    articlesCount: 22,
    publishingStatus: 'CONNECTED',
    brandVoiceTone: 'Calm & Thoughtful (Sage)',
    geoContext: 'Ahmedabad, Gujarat, India',
  },
  {
    id: 'web-3',
    name: 'Acme Growth Labs (EU)',
    domain: 'eu.acme.io',
    industry: 'Data Privacy & Cloud Security',
    country: 'Germany',
    language: 'English / German',
    articlesCount: 14,
    publishingStatus: 'NEEDS_AUTH',
    brandVoiceTone: 'Technical & Analytical',
    geoContext: 'Berlin / EU',
  },
];

export default function WebsitesPage() {
  const [websites, setWebsites] = useState<WebsiteItem[]>(mockWebsites);
  const [selectedSite, setSelectedSite] = useState<WebsiteItem>(mockWebsites[0]);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout
      title="Multi-Website Portfolio"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary btn-sm" onClick={() => alert('New website connection wizard...')}>
            + Connect New Website
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Multi-Website & Brand Portfolio</h1>
        <p className="page-subtitle">
          Manage multiple domains, isolated brand voices, regional GEO targeting, and multilingual publishing under one account.
        </p>
      </div>

      <div className="master-detail-split" style={{ alignItems: 'start' }}>
        {/* Left: Websites List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 6px 0' }}>
            Connected Brands & Domains ({websites.length})
          </h3>

          {websites.map((site) => (
            <div
              key={site.id}
              className="card"
              onClick={() => setSelectedSite(site)}
              style={{
                cursor: 'pointer',
                padding: 'var(--space-4) var(--space-5)',
                border: selectedSite.id === site.id ? '2px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                background: selectedSite.id === site.id ? 'var(--color-cream-warm)' : 'var(--surface-card)',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {site.name}
                </h4>
                <span className={`badge ${site.publishingStatus === 'CONNECTED' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                  {site.publishingStatus === 'CONNECTED' ? 'Live & Synced' : 'Action Req'}
                </span>
              </div>

              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
                <code>{site.domain}</code>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border-soft)', paddingTop: 8 }}>
                <span>📍 {site.geoContext}</span>
                <span>🌐 {site.language}</span>
                <span>{site.articlesCount} articles</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Selected Site Detailed Configuration (Req 67, 81, 82) */}
        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 12 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
                  {selectedSite.name} — Settings
                </h2>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                  Dedicated content rules and regional localization
                </span>
              </div>
              {saved && <span style={{ color: 'var(--color-success)', fontSize: 12 }}>✓ Saved</span>}
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="grid-2" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <label className="label">Brand / Website Name</label>
                  <input className="input" defaultValue={selectedSite.name} />
                </div>
                <div>
                  <label className="label">Canonical Domain</label>
                  <input className="input" defaultValue={selectedSite.domain} />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <label className="label">Primary Language (Req 81)</label>
                  <select className="select" defaultValue={selectedSite.language.split(' ')[0]}>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                    <option value="Gujarati">Gujarati (ગુજરાતી)</option>
                    <option value="Spanish">Spanish (Español)</option>
                    <option value="French">French (Français)</option>
                    <option value="German">German (Deutsch)</option>
                  </select>
                </div>
                <div>
                  <label className="label">GEO / Local Targeting (Req 82)</label>
                  <input className="input" defaultValue={selectedSite.geoContext} placeholder="e.g. Ahmedabad, Gujarat" />
                </div>
              </div>

              <div>
                <label className="label">Niche & Industry</label>
                <input className="input" defaultValue={selectedSite.industry} />
              </div>

              <div>
                <label className="label">Dedicated Brand Tone of Voice</label>
                <select className="select" defaultValue={selectedSite.brandVoiceTone}>
                  <option value="Authoritative & Inspiring">Authoritative & Inspiring</option>
                  <option value="Calm & Thoughtful (Sage)">Calm & Thoughtful (Sage)</option>
                  <option value="Technical & Analytical">Technical & Analytical</option>
                  <option value="Conversational & Engaging">Conversational & Engaging</option>
                </select>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 14 }}>
                <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>CMS Publishing Target</h4>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span className="badge badge-sage">WordPress REST API Active</span>
                  <span className="badge badge-cream">Auto-Release Armed</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                Save Website Preferences
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
