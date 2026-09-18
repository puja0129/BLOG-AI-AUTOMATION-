'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';

const WORKFLOW_STEPS = [
  { key: 'research', label: 'Research', icon: '◈', desc: 'Analyzing topic and gathering insights' },
  { key: 'keyword', label: 'Keywords', icon: '◇', desc: 'Finding optimal keywords' },
  { key: 'competitor', label: 'Competitor', icon: '◆', desc: 'Analyzing top-ranking content' },
  { key: 'outline', label: 'Outline', icon: '≡', desc: 'Creating content structure' },
  { key: 'content', label: 'Content', icon: '✏', desc: 'Generating full blog post' },
  { key: 'seo', label: 'SEO', icon: '◈', desc: 'Optimizing for search engines' },
  { key: 'factcheck', label: 'Fact Check', icon: '✓', desc: 'Verifying claims and facts' },
];

export default function NewBlogPage() {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'generating'>('form');
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState({
    topic: '',
    targetKeywords: '',
    tone: 'professional',
    targetAudience: '',
    language: 'en',
    wordCount: '2000',
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.topic.trim()) return;
    setStep('generating');
    setActiveStep(0);

    // Simulate pipeline steps
    for (let i = 0; i <= WORKFLOW_STEPS.length; i++) {
      await new Promise((r) => setTimeout(r, 1200));
      setActiveStep(i);
    }
    await new Promise((r) => setTimeout(r, 500));
    router.push('/editor');
  };

  const handleCancel = () => {
    setStep('form');
    setActiveStep(0);
  };

  return (
    <DashboardLayout title="Generate New Blog">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div className="page-header">
          <h1 className="page-title">Generate New Blog</h1>
          <p className="page-subtitle">Enter your topic and let AI create a complete, SEO-optimized blog post.</p>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleGenerate}>
            <div className="card" style={{ borderRadius: 'var(--radius-2xl)', marginBottom: 'var(--space-5)' }}>
              <div className="card-header">
                <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 600 }}>Blog Topic</span>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label" htmlFor="topic-input">Topic / Title Idea *</label>
                  <input
                    id="topic-input"
                    className="input"
                    placeholder="e.g., How to improve your content marketing strategy in 2025"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label" htmlFor="keywords-input">Target Keywords</label>
                  <input
                    id="keywords-input"
                    className="input"
                    placeholder="content marketing, SEO strategy, blog writing (comma-separated)"
                    value={form.targetKeywords}
                    onChange={(e) => setForm({ ...form, targetKeywords: e.target.value })}
                  />
                  <p className="form-hint">Separate multiple keywords with commas</p>
                </div>

                <div className="grid-2">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label" htmlFor="tone-input">Writing Tone</label>
                    <select
                      id="tone-input"
                      className="input"
                      value={form.tone}
                      onChange={(e) => setForm({ ...form, tone: e.target.value })}
                    >
                      <option value="professional">Professional</option>
                      <option value="conversational">Conversational</option>
                      <option value="educational">Educational</option>
                      <option value="casual">Casual</option>
                      <option value="authoritative">Authoritative</option>
                    </select>
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label" htmlFor="wordcount-input">Target Word Count</label>
                    <select
                      id="wordcount-input"
                      className="input"
                      value={form.wordCount}
                      onChange={(e) => setForm({ ...form, wordCount: e.target.value })}
                    >
                      <option value="1000">~1,000 words</option>
                      <option value="1500">~1,500 words</option>
                      <option value="2000">~2,000 words</option>
                      <option value="2500">~2,500 words</option>
                      <option value="3000">~3,000 words</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label" htmlFor="audience-input">Target Audience</label>
                  <input
                    id="audience-input"
                    className="input"
                    placeholder="e.g., Small business owners, Digital marketers, Beginners"
                    value={form.targetAudience}
                    onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Generation Pipeline Preview */}
            <div className="card card-sage" style={{ marginBottom: 'var(--space-5)', borderRadius: 'var(--radius-xl)' }}>
              <div className="card-body">
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                  AI Generation Pipeline
                </p>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                  {WORKFLOW_STEPS.map((s, i) => (
                    <div key={s.key} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                      <span className="badge badge-cream" style={{ fontSize: 10 }}>
                        {s.icon} {s.label}
                      </span>
                      {i < WORKFLOW_STEPS.length - 1 && (
                        <span style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              id="generate-btn"
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              ✦ Start Generation
            </button>
          </form>
        ) : (
          /* Generating State */
          <div className="card" style={{ borderRadius: 'var(--radius-2xl)' }}>
            <div className="card-body" style={{ padding: 'var(--space-10)' }}>
              <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'var(--color-sage-soft)',
                  margin: '0 auto var(--space-4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div className="spinner" style={{ width: 24, height: 24, borderWidth: 3 }} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', marginBottom: 8 }}>
                  Generating your blog
                </h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: 0, fontSize: 'var(--text-sm)' }}>
                  {activeStep < WORKFLOW_STEPS.length
                    ? WORKFLOW_STEPS[activeStep]?.desc
                    : 'Finalizing your blog post...'}
                </p>
              </div>

              {/* Steps */}
              <div style={{ maxWidth: 400, margin: '0 auto' }}>
                {WORKFLOW_STEPS.map((step, i) => (
                  <div
                    key={step.key}
                    className={`step-item ${i === activeStep ? 'active-step' : ''}`}
                  >
                    <div
                      className={`step-dot ${
                        i < activeStep ? 'done' :
                        i === activeStep ? 'current' : 'pending'
                      }`}
                    >
                      {i < activeStep ? '✓' : i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: 'var(--text-sm)',
                        fontWeight: i === activeStep ? 600 : 400,
                        color: i < activeStep ? 'var(--color-success)' :
                               i === activeStep ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                      }}>
                        {step.label}
                      </div>
                      {i === activeStep && (
                        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{step.desc}</div>
                      )}
                    </div>
                    {i === activeStep && (
                      <div style={{ marginLeft: 'auto' }}>
                        <div className="spinner" style={{ width: 14, height: 14 }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div style={{ marginTop: 'var(--space-6)' }}>
                <div className="progress-bar">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${(activeStep / WORKFLOW_STEPS.length) * 100}%`, transition: 'width 0.6s ease' }}
                  />
                </div>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  marginTop: 'var(--space-2)',
                  fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)',
                }}>
                  <span>Step {Math.min(activeStep + 1, WORKFLOW_STEPS.length)} of {WORKFLOW_STEPS.length}</span>
                  <button
                    type="button"
                    onClick={handleCancel}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'var(--color-text-muted)', fontSize: 11,
                      textDecoration: 'underline', padding: 0,
                    }}
                  >
                    Cancel generation
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
