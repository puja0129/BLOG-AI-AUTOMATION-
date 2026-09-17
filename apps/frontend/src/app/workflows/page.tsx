'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface PipelineStage {
  id: string;
  name: string;
  description: string;
  agent: string;
  enabled: boolean;
  required: boolean;
  timeoutSec: number;
}

const initialStages: PipelineStage[] = [
  { id: 'research', name: 'Topic Research & Citations', description: 'Gathers live citations, statistical benchmarks, and case studies.', agent: 'Research Agent', enabled: true, required: true, timeoutSec: 60 },
  { id: 'keywords', name: 'Keyword & Entity Discovery', description: 'Calculates high-intent clusters and LSI semantic targets.', agent: 'Keyword Agent', enabled: true, required: true, timeoutSec: 45 },
  { id: 'competitors', name: 'Competitor Gap Scrape', description: 'Analyzes SERP top 10 rankings to detect unanswered angles.', agent: 'Competitor Agent', enabled: true, required: false, timeoutSec: 90 },
  { id: 'outline', name: 'Outline Architecture', description: 'Builds comprehensive H1-H4 structure with narrative flow.', agent: 'Outline Agent', enabled: true, required: true, timeoutSec: 40 },
  { id: 'content', name: 'Long-Form Composition', description: 'Generates 2,000-3,500 word narrative matching Brand Voice.', agent: 'Writer Agent', enabled: true, required: true, timeoutSec: 180 },
  { id: 'seo', name: 'On-Page SEO Optimization', description: 'Balances keyword density, meta tags, and structured schema.', agent: 'SEO Agent', enabled: true, required: true, timeoutSec: 45 },
  { id: 'factcheck', name: 'Fact & Claim Verification', description: 'Cross-checks every statistical claim against source registry.', agent: 'Fact Checker Agent', enabled: true, required: true, timeoutSec: 90 },
  { id: 'detector', name: 'AI Pattern Neutralizer', description: 'Smooths sentence rhythm and removes repetitive clichés.', agent: 'Neutralizer Agent', enabled: true, required: false, timeoutSec: 60 },
  { id: 'review', name: 'Editorial Review Gate', description: 'Pauses pipeline for human approval before pushing live.', agent: 'Human in the Loop', enabled: true, required: false, timeoutSec: 0 },
  { id: 'publish', name: 'Multi-Channel Dispatch', description: 'Pushes live article to WordPress, Ghost, or Webhook.', agent: 'Publishing Agent', enabled: true, required: true, timeoutSec: 30 },
];

const mockRecentRuns = [
  { id: 'run-902', topic: 'Modern Content Intelligence in 2025', status: 'COMPLETED', duration: '3m 12s', score: 92, completedAt: '20 mins ago' },
  { id: 'run-901', topic: 'The Complete Guide to Technical SEO', status: 'IN_REVIEW', duration: '2m 45s', score: 85, completedAt: '1 hour ago' },
  { id: 'run-900', topic: 'How AI is Transforming Content Marketing', status: 'COMPLETED', duration: '3m 05s', score: 88, completedAt: '3 hours ago' },
  { id: 'run-899', topic: 'Understanding E-E-A-T: What Google Really Wants', status: 'COMPLETED', duration: '2m 58s', score: 90, completedAt: '5 hours ago' },
  { id: 'run-898', topic: 'Link Building Strategies in 2025', status: 'FAILED', duration: '1m 14s', score: null, completedAt: '1 day ago' },
];

export default function WorkflowsPage() {
  const [stages, setStages] = useState(initialStages);
  const [autoPublishMinScore, setAutoPublishMinScore] = useState(85);
  const [maxRetries, setMaxRetries] = useState(3);
  const [saved, setSaved] = useState(false);

  const toggleStage = (id: string) => {
    setStages(stages.map((s) => (s.id === id && !s.required ? { ...s, enabled: !s.enabled } : s)));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <DashboardLayout
      title="Workflow Studio"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {saved && (
            <span style={{ fontSize: 13, color: 'var(--color-success)', fontWeight: 500 }}>
              ✓ Pipeline saved
            </span>
          )}
          <button className="btn btn-primary btn-sm" onClick={handleSave}>
            Save Pipeline Configuration
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Automated Pipeline Orchestrator</h1>
        <p className="page-subtitle">Configure the 10-stage AI editorial workflow, control gatekeeper policies, and review pipeline execution runs.</p>
      </div>

      {/* Top Banner Stats */}
      <div className="grid-stats" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="stat-card">
          <div className="stat-value">10 Stages</div>
          <div className="stat-label">End-to-End Orchestration</div>
          <div className="stat-change up">{stages.filter(s => s.enabled).length} Stages Enabled</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">2m 54s</div>
          <div className="stat-label">Average Pipeline Duration</div>
          <div className="stat-change up">Fast Execution via BullMQ</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">96.4%</div>
          <div className="stat-label">First-Pass Pass Rate</div>
          <div className="stat-change up">High Quality Synthesis</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">88.2</div>
          <div className="stat-label">Average SEO Quality Score</div>
          <div className="stat-change up">Exceeds 85 Threshold</div>
        </div>
      </div>

      {/* Visual Workflow Pipeline Cards */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
              Sequential Editorial Pipeline
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', margin: '4px 0 0 0' }}>
              Jobs flow from left to right through background BullMQ workers. Toggle optional stages below.
            </p>
          </div>
          <span className="badge badge-sage">BullMQ Active</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {stages.map((stage, index) => (
            <div
              key={stage.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: stage.enabled ? 'var(--surface-card)' : 'var(--surface-app)',
                opacity: stage.enabled ? 1 : 0.6,
                transition: 'all 0.2s ease',
                flexWrap: 'wrap',
              }}
            >
              {/* Step number badge */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: stage.enabled ? 'var(--color-sage-primary)' : 'var(--color-border)',
                  color: stage.enabled ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 12,
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </div>

              {/* Title & Desc */}
              <div style={{ flex: '1 1 240px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-text-primary)' }}>
                    {stage.name}
                  </span>
                  <span className="badge badge-cream" style={{ fontSize: 10 }}>
                    {stage.agent}
                  </span>
                  {stage.required && (
                    <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>[Required]</span>
                  )}
                </div>
                <p style={{ margin: '2px 0 0 0', fontSize: 12, color: 'var(--color-text-secondary)' }}>
                  {stage.description}
                </p>
              </div>

              {/* Timeout & Toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0, marginLeft: 'auto' }}>
                {stage.timeoutSec > 0 && (
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                    ⏱ {stage.timeoutSec}s limit
                  </span>
                )}
                {!stage.required ? (
                  <button
                    onClick={() => toggleStage(stage.id)}
                    className={`btn btn-sm ${stage.enabled ? 'btn-secondary' : 'btn-ghost'}`}
                    style={{ fontSize: 11, padding: '3px 10px' }}
                  >
                    {stage.enabled ? 'Enabled' : 'Disabled'}
                  </button>
                ) : (
                  <span className="badge badge-success" style={{ fontSize: 11 }}>Core</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline Policy Configuration */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 16, marginBottom: 'var(--space-3)' }}>
            Automated Quality Gates
          </h3>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
            Enforce automated publication thresholds to ensure no substandard drafts slip into production.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                <span style={{ fontWeight: 500 }}>Auto-Publish Minimum SEO Score</span>
                <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{autoPublishMinScore} / 100</span>
              </div>
              <input
                type="range"
                min="70"
                max="95"
                value={autoPublishMinScore}
                onChange={(e) => setAutoPublishMinScore(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--color-sage-primary)' }}
              />
            </div>

            <div>
              <label className="label">Dead-Letter Queue (DLQ) Retry Limit</label>
              <select
                className="select"
                value={maxRetries}
                onChange={(e) => setMaxRetries(parseInt(e.target.value))}
              >
                <option value={1}>1 Retry (Fast fail)</option>
                <option value={3}>3 Retries with exponential backoff (Recommended)</option>
                <option value={5}>5 Retries (Resilient)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Execution Log Summary */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 16, marginBottom: 'var(--space-3)' }}>
            Recent Pipeline Runs
          </h3>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
            Live status of automated runs triggered across topics.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {mockRecentRuns.map((run) => (
              <div
                key={run.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border-soft)',
                  background: 'var(--surface-app)',
                  fontSize: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{run.topic}</div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{run.duration} · {run.completedAt}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {run.score && (
                    <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>{run.score} score</span>
                  )}
                  <span
                    className={`badge ${
                      run.status === 'COMPLETED'
                        ? 'badge-success'
                        : run.status === 'IN_REVIEW'
                        ? 'badge-warning'
                        : 'badge-error'
                    }`}
                  >
                    {run.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
