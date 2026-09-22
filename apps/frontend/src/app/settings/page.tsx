'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

type SettingsTab = 'brand' | 'ai' | 'publishing' | 'team' | 'billing';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('brand');
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Brand Voice state
  const [brandVoice, setBrandVoice] = useState({
    name: 'Acme Content Studio',
    tone: 'Authoritative & Inspiring',
    readingLevel: 'College',
    targetAudience: 'B2B SaaS founders, marketing leaders, and technical product managers',
    persona: 'A knowledgeable industry insider who explains complex concepts with clarity and actionable precision.',
    bannedWords: 'synergy, leverage, delve, game-changer, unlock, tapestry, beacon, testament',
    keyGuidelines: 'Always back up statements with recent statistics. Maintain active voice and write concise sentences with vivid verbs.',
  });

  // AI Providers state
  const [aiConfig, setAiConfig] = useState({
    defaultProvider: 'openai',
    defaultModel: 'gpt-4o',
    temperature: 0.7,
    maxTokens: 4000,
    openaiKey: 'sk-proj-••••••••••••••••••••••••••••••••',
    anthropicKey: 'sk-ant-••••••••••••••••••••••••••••••••',
    geminiKey: 'AIzaSy••••••••••••••••••••••••••••••••',
    enableFallback: true,
  });

  // Publishing state
  const [publishingConfig, setPublishingConfig] = useState({
    wpUrl: 'https://blog.acme.io/wp-json/wp/v2',
    wpUser: 'editor_bot',
    wpAppPassword: '•••• •••• •••• ••••',
    ghostUrl: 'https://acme.ghost.io',
    ghostKey: '64d1f••••••••••••••••••••:••••••••',
    webhookUrl: 'https://api.acme.io/webhooks/blog-published',
    autoPublishApproved: false,
  });

  // Team state
  const [teamMembers, setTeamMembers] = useState([
    { name: 'Sarah Jenkins', email: 'sarah@acme.io', role: 'SuperAdmin', status: 'Active' },
    { name: 'David Mercer', email: 'david@acme.io', role: 'Editor', status: 'Active' },
    { name: 'Elena Rostova', email: 'elena@acme.io', role: 'Writer', status: 'Active' },
    { name: 'Marcus Chen', email: 'marcus@acme.io', role: 'Reviewer', status: 'Invited' },
  ]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', role: 'Writer' });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }, 600);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteForm.name.trim() || !inviteForm.email.trim()) return;
    setTeamMembers((prev) => [
      ...prev,
      { name: inviteForm.name.trim(), email: inviteForm.email.trim(), role: inviteForm.role, status: 'Invited' },
    ]);
    setShowInviteModal(false);
    setInviteForm({ name: '', email: '', role: 'Writer' });
    setToastMsg(`Invitation sent to ${inviteForm.email.trim()}`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <DashboardLayout
      title="Platform Settings"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--color-success)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              ✓ Changes saved
            </span>
          )}
          <button
            className="btn btn-primary btn-sm"
            onClick={handleSave}
            disabled={isSaving}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            {isSaving && <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />}
            {isSaving ? 'Saving...' : 'Save Preferences'}
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Settings & Configuration</h1>
        <p className="page-subtitle">Manage brand voice rules, AI model orchestrators, and external publishing destinations.</p>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { key: 'brand', label: 'Brand Voice & Style', icon: '✦' },
          { key: 'ai', label: 'AI Provider Engine', icon: '◈' },
          { key: 'publishing', label: 'Publishing & APIs', icon: '⬆' },
          { key: 'team', label: 'Team & Permissions', icon: '👥' },
          { key: 'billing', label: 'Usage & Quotas', icon: '📊' },
        ].map((tab) => (
          <button
            key={tab.key}
            className={`tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key as SettingsTab)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Brand Voice Tab */}
      {activeTab === 'brand' && (
        <div className="dashboard-split" style={{ alignItems: 'start' }}>
          <div className="card">
            <div className="card-body">
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 'var(--space-2)' }}>
                Editorial Brand Identity
              </h2>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
                These parameters feed directly into the AI system prompts for outline generation, draft composition, and tone auditing.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div>
                  <label className="label">Brand / Organization Name</label>
                  <input
                    className="input"
                    value={brandVoice.name}
                    onChange={(e) => setBrandVoice({ ...brandVoice, name: e.target.value })}
                  />
                </div>

                <div className="grid-2" style={{ gap: 'var(--space-4)' }}>
                  <div>
                    <label className="label">Tone of Voice</label>
                    <select
                      className="input select"
                      value={brandVoice.tone}
                      onChange={(e) => setBrandVoice({ ...brandVoice, tone: e.target.value })}
                    >
                      <option value="Authoritative & Inspiring">Authoritative & Inspiring</option>
                      <option value="Conversational & Engaging">Conversational & Engaging</option>
                      <option value="Technical & Analytical">Technical & Analytical</option>
                      <option value="Calm & Thoughtful">Calm & Thoughtful (Sage)</option>
                      <option value="Journalistic & Objective">Journalistic & Objective</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Target Reading Level</label>
                    <select
                      className="input select"
                      value={brandVoice.readingLevel}
                      onChange={(e) => setBrandVoice({ ...brandVoice, readingLevel: e.target.value })}
                    >
                      <option value="Grade 8-9">Grade 8-9 (Accessible)</option>
                      <option value="Grade 10-12">Grade 10-12 (Professional)</option>
                      <option value="College">College (Advanced Industry)</option>
                      <option value="Academic">Academic / Research Grade</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Target Audience Definition</label>
                  <textarea
                    className="input textarea"
                    rows={3}
                    value={brandVoice.targetAudience}
                    onChange={(e) => setBrandVoice({ ...brandVoice, targetAudience: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label">Author Persona & Narrative Voice</label>
                  <textarea
                    className="input textarea"
                    rows={3}
                    value={brandVoice.persona}
                    onChange={(e) => setBrandVoice({ ...brandVoice, persona: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label">Restricted / Banned Words & Clichés (Comma-separated)</label>
                  <input
                    className="input"
                    value={brandVoice.bannedWords}
                    onChange={(e) => setBrandVoice({ ...brandVoice, bannedWords: e.target.value })}
                  />
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 4, display: 'block' }}>
                    The AI Editor & Detector agent will flag or replace these phrases during drafting and fact-checking.
                  </span>
                </div>

                <div>
                  <label className="label">Editorial Rule Checklist</label>
                  <textarea
                    className="input textarea"
                    rows={3}
                    value={brandVoice.keyGuidelines}
                    onChange={(e) => setBrandVoice({ ...brandVoice, keyGuidelines: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Side Guidance Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div className="card" style={{ background: 'var(--color-cream-warm)', border: '1px solid var(--color-taupe-warm)' }}>
              <div className="card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <span style={{ fontSize: 18, color: 'var(--color-text-primary)' }}>🌿</span>
                  <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0, color: 'var(--color-text-primary)' }}>
                    Sage Editorial Philosophy
                  </h3>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  High-quality organic search content wins through depth, original data, and calm credibility. 
                  Avoid hyperbole, repetitive AI transitions, and empty filler adjectives.
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Voice Calibration Status</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-success)', fontWeight: 700, fontSize: 15 }}>
                    94%
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Calibration High</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Rules synced across all 10 worker agents</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', borderTop: '1px solid var(--color-border-soft)', paddingTop: 10 }}>
                  ✓ 8 banned phrases active<br />
                  ✓ Audience context injected<br />
                  ✓ Fact-checker benchmark linked
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Provider Tab */}
      {activeTab === 'ai' && (
        <div style={{ maxWidth: 840, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="card">
            <div className="card-body">
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 'var(--space-2)' }}>
                LLM Orchestration & Failover
              </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
              Configure provider credentials. The background BullMQ worker pipeline automatically falls back if rate limits occur.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <div className="grid-2" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <label className="label">Primary AI Provider</label>
                  <select
                    className="input select"
                    value={aiConfig.defaultProvider}
                    onChange={(e) => setAiConfig({ ...aiConfig, defaultProvider: e.target.value })}
                  >
                    <option value="openai">OpenAI (GPT-4o / GPT-4o mini)</option>
                    <option value="anthropic">Anthropic (Claude 3.5 Sonnet)</option>
                    <option value="gemini">Google Cloud (Gemini 1.5 Pro)</option>
                  </select>
                </div>
                <div>
                  <label className="label">Default Model</label>
                  <select
                    className="input select"
                    value={aiConfig.defaultModel}
                    onChange={(e) => setAiConfig({ ...aiConfig, defaultModel: e.target.value })}
                  >
                    <option value="gpt-4o">gpt-4o (State of the art)</option>
                    <option value="gpt-4o-mini">gpt-4o-mini (High throughput)</option>
                    <option value="claude-3-5-sonnet-20241022">claude-3-5-sonnet (Editorial nuance)</option>
                    <option value="gemini-1.5-pro">gemini-1.5-pro (Long context & research)</option>
                  </select>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <label className="label" style={{ margin: 0 }}>Creative Temperature: {aiConfig.temperature}</label>
                  <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>0.0 = Deterministic · 1.0 = Highly Creative</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.0"
                  step="0.05"
                  value={aiConfig.temperature}
                  onChange={(e) => setAiConfig({ ...aiConfig, temperature: parseFloat(e.target.value) })}
                  style={{ width: '100%', accentColor: 'var(--color-sage-primary)' }}
                />
              </div>

              {/* API Keys */}
              <div style={{ borderTop: '1px solid var(--color-border-soft)', paddingTop: 'var(--space-4)' }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 'var(--space-3)' }}>Provider API Keys</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>OpenAI API Key</span>
                      <span className="badge badge-success">Active · Verified</span>
                    </div>
                    <input
                      className="input"
                      type="password"
                      value={aiConfig.openaiKey}
                      onChange={(e) => setAiConfig({ ...aiConfig, openaiKey: e.target.value })}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>Anthropic Claude Key</span>
                      <span className="badge badge-success">Active · Verified</span>
                    </div>
                    <input
                      className="input"
                      type="password"
                      value={aiConfig.anthropicKey}
                      onChange={(e) => setAiConfig({ ...aiConfig, anthropicKey: e.target.value })}
                    />
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>Google Gemini Key</span>
                      <span className="badge badge-sage">Ready to Connect</span>
                    </div>
                    <input
                      className="input"
                      type="password"
                      value={aiConfig.geminiKey}
                      onChange={(e) => setAiConfig({ ...aiConfig, geminiKey: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      )}

      {/* Publishing Tab */}
      {activeTab === 'publishing' && (
        <div style={{ maxWidth: 840, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="card">
            <div className="card-body">
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 'var(--space-2)' }}>
                Connected Publishing Destinations
              </h2>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>
                Sync drafted, reviewed, or scheduled articles directly to CMS platforms via authenticated APIs.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                {/* WordPress */}
                <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>🌐</span>
                      <div>
                        <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>WordPress REST API</h4>
                        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Self-hosted or VIP WordPress instances</span>
                      </div>
                    </div>
                    <span className="badge badge-success">Connected</span>
                  </div>

                  <div className="grid-2" style={{ gap: 'var(--space-3)' }}>
                    <div>
                      <label className="label">Endpoint URL</label>
                      <input
                        className="input"
                        value={publishingConfig.wpUrl}
                        onChange={(e) => setPublishingConfig({ ...publishingConfig, wpUrl: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label">Application Username</label>
                      <input
                        className="input"
                        value={publishingConfig.wpUser}
                        onChange={(e) => setPublishingConfig({ ...publishingConfig, wpUser: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Ghost */}
                <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>👻</span>
                      <div>
                        <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>Ghost Admin API</h4>
                        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Modern publishing with native newsletter support</span>
                      </div>
                    </div>
                    <span className="badge badge-sage">Configured</span>
                  </div>

                  <div className="grid-2" style={{ gap: 'var(--space-3)' }}>
                    <div>
                      <label className="label">Ghost Instance URL</label>
                      <input
                        className="input"
                        value={publishingConfig.ghostUrl}
                        onChange={(e) => setPublishingConfig({ ...publishingConfig, ghostUrl: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label">Admin API Key</label>
                      <input
                        className="input"
                        type="password"
                        value={publishingConfig.ghostKey}
                        onChange={(e) => setPublishingConfig({ ...publishingConfig, ghostKey: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Custom Webhook */}
                <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>⚡</span>
                      <div>
                        <h4 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>Custom Webhook Dispatcher</h4>
                        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Send JSON payload upon article generation or status change</span>
                      </div>
                    </div>
                    <button className="btn btn-ghost btn-sm">Test Ping</button>
                  </div>

                  <div>
                    <label className="label">Webhook Target URL</label>
                    <input
                      className="input"
                      value={publishingConfig.webhookUrl}
                      onChange={(e) => setPublishingConfig({ ...publishingConfig, webhookUrl: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div style={{ maxWidth: 840 }}>
          <div className="card">
            <div className="card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>Team & Collaborators</h2>
                  <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: '4px 0 0 0' }}>
                    Manage editorial roles and permissions.
                  </p>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => setShowInviteModal(true)}>+ Invite Member</button>
              </div>

              <div className="table-wrapper">
                <table className="table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((user) => (
                      <tr key={user.email}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--color-sage-soft)', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 13 }}>
                              {user.name[0]}
                            </div>
                            <div>
                              <div style={{ fontWeight: 500, fontSize: 13 }}>{user.name}</div>
                              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-sage">{user.role}</span>
                        </td>
                        <td>
                          <span className={`badge ${user.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-ghost btn-sm" style={{ padding: '2px 8px', fontSize: 11 }}>
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Usage & Quotas Tab */}
      {activeTab === 'billing' && (
        <div style={{ maxWidth: 840, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid-3">
            <div className="stat-card">
              <div className="stat-value">184,200</div>
              <div className="stat-label">Tokens Used This Cycle</div>
              <div className="stat-change up">36% of 500,000 monthly quota</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">48</div>
              <div className="stat-label">Articles Generated</div>
              <div className="stat-change">42 Published</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">99.8%</div>
              <div className="stat-label">Worker Uptime</div>
              <div className="stat-change up">14 Queues Operational</div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Resource Consumption by Agent</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { agent: 'Content Writer Agent', pct: 45, tokens: '82,890 tokens' },
                  { agent: 'Fact Checker & Research', pct: 25, tokens: '46,050 tokens' },
                  { agent: 'SEO & Keyword Clusterer', pct: 15, tokens: '27,630 tokens' },
                  { agent: 'AI Pattern Neutralizer', pct: 10, tokens: '18,420 tokens' },
                  { agent: 'Competitor Gap Analyzer', pct: 5, tokens: '9,210 tokens' },
                ].map((item) => (
                  <div key={item.agent}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                      <span style={{ fontWeight: 500 }}>{item.agent}</span>
                      <span style={{ color: 'var(--color-text-muted)' }}>{item.tokens} ({item.pct}%)</span>
                    </div>
                    <div className="score-bar-track">
                      <div className="score-bar-fill fill-sage" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Invite Member Modal */}
      {showInviteModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 'var(--space-4)',
          }}
          onClick={() => setShowInviteModal(false)}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: 440,
              boxShadow: 'var(--shadow-xl)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-header">
              <h3 style={{ margin: 0, fontSize: 16 }}>Invite Team Member</h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowInviteModal(false)}
                style={{ padding: '2px 8px' }}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleInviteSubmit}>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div>
                  <label className="label">Full Name</label>
                  <input
                    className="input"
                    placeholder="e.g. Alex Morgan"
                    value={inviteForm.name}
                    onChange={(e) => setInviteForm({ ...inviteForm, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label">Work Email</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="alex@acme.io"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label">Role & Permissions</label>
                  <select
                    className="input select"
                    value={inviteForm.role}
                    onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                  >
                    <option value="SuperAdmin">SuperAdmin (Full control)</option>
                    <option value="Editor">Editor (Review and publish)</option>
                    <option value="Writer">Writer (Create and edit drafts)</option>
                    <option value="Reviewer">Reviewer (Audit and comment only)</option>
                  </select>
                </div>
              </div>
              <div className="card-footer" style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowInviteModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Feedback Toast */}
      {toastMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: 'var(--space-6)',
            right: 'var(--space-6)',
            background: 'var(--surface-card)',
            border: '1px solid var(--color-border-strong)',
            color: 'var(--color-text-primary)',
            padding: '10px 18px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>✓</span>
          <span>{toastMsg}</span>
        </div>
      )}
    </DashboardLayout>
  );
}
