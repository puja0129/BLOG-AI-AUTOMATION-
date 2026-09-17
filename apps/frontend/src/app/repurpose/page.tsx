'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

type Platform = 'linkedin' | 'x' | 'newsletter' | 'carousel' | 'video_script' | 'instagram';

export default function RepurposePage() {
  const [selectedArticle, setSelectedArticle] = useState('10 Ways to Improve Your Content Strategy in 2025');
  const [activePlatform, setActivePlatform] = useState<Platform>('linkedin');
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const mockContent: Record<Platform, string> = {
    linkedin: `90% of content marketing fails for one simple reason: generic AI tropes.

In our latest deep dive, we break down why traditional content strategy is breaking down in 2025:

1. Search intent is no longer just keywords — it's about information gain.
2. Google E-E-A-T directly tests your original dataset and real author credentials.
3. Repetitive sentence rhythms get down-ranked by LLM ranking classifiers.

Swipe through our framework or read the complete tactical guide: https://blog.acme.io/content-strategy-2025

#ContentMarketing #SEO #AIWriting #B2BGrowth`,

    x: `1/7 Most teams are producing more content than ever, but organic search traffic is dropping. Why?

Because Google's 2025 algorithms prioritize "Information Gain" over length.

Here is how to fix your strategy 🧵👇

2/7 Rule #1: Stop generating generic stock photos.
Readers bounce when visuals look like fake 3D cartoons. Use authentic diagrams or licensed photography with verified licensing.

3/7 Rule #2: Target LSI Semantic Clusters, not single keywords.
Map 1 Core Pillar to 5-8 sub-clusters with dedicated internal link anchors.

4/7 Read the full tactical breakdown: https://blog.acme.io/content-strategy-2025`,

    newsletter: `Subject: Why generic AI content is quietly killing your rankings

Hi there,

If your organic search traffic felt sluggish this month, you are not alone.

Google's newest algorithmic updates focus relentlessly on one standard: original information gain. Over 70% of published posts now get flagged for uniform AI cadence and repetitive transitions.

In this week's featured edition:
- How to calibrate your editorial Brand Voice
- Why technical flowcharts outperform stock photos
- A 4-step checklist to avoid keyword cannibalization

Read the complete breakdown on our blog [Link].

Until next week,
The BlogAI Editorial Team`,

    carousel: `Slide 1:
Title: 10 Ways to Upgrade Your Content Strategy
Subtitle: Why 2025 requires calm editorial depth

Slide 2:
01. Kill Generic Clichés
Ditch "In today's fast-paced world" and "game-changer". Focus on immediate proof points.

Slide 3:
02. Context-Specific Visuals
Replace generic stock graphics with technical flowcharts and photorealistic documentary visuals.

Slide 4:
03. Pillar-Cluster Mapping
Organize content into tightly linked thematic clusters rather than isolated articles.

Slide 5:
Save this post for your next content sprint! 🌿`,

    video_script: `[0:00 - 0:05 Hook]
"If you are still using generic AI prompts for your company blog, you are quietly destroying your SEO rankings."

[0:05 - 0:25 The Problem]
"Google now penalizes articles with uniform sentence rhythms and repetitive transition phrases. The solution isn't writing less — it's adding verifiable facts and context-specific diagrams."

[0:25 - 0:45 The Fix]
"Here are the three things our editorial team changed this week to double our organic click-through rate..."`,

    instagram: `Quality over clutter. 🌿

Modern organic content wins when it's built with calm authority, original research, and context-specific visuals.

Swipe to see our 5 rules for 2025 editorial planning 👉

Link in bio to read the full guide.

#ContentStrategy #SlowMarketing #B2BMarketing #MinimalistDesign #BrandVoice`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(mockContent[activePlatform]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 600);
  };

  return (
    <DashboardLayout
      title="Content Repurposing"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={handleRegenerate}>
            {generating ? 'Synthesizing...' : '↻ Regenerate All Channels'}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => alert('Scheduled across all connected social channels!')}>
            Schedule Syndication
          </button>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">AI Content Repurposing Studio</h1>
        <p className="page-subtitle">
          Turn any published blog post into high-impact social posts, email newsletters, carousels, and video scripts in seconds.
        </p>
      </div>

      {/* Select Source Blog */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <label className="label">Source Published Article</label>
            <select
              className="select"
              value={selectedArticle}
              onChange={(e) => setSelectedArticle(e.target.value)}
            >
              <option value="10 Ways to Improve Your Content Strategy in 2025">
                10 Ways to Improve Your Content Strategy in 2025 (Published)
              </option>
              <option value="The Complete Guide to Technical SEO for Beginners">
                The Complete Guide to Technical SEO for Beginners (In Review)
              </option>
              <option value="Understanding E-E-A-T: What Google Really Wants">
                Understanding E-E-A-T: What Google Really Wants (Published)
              </option>
            </select>
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <span className="badge badge-success" style={{ height: 38, display: 'inline-flex', alignItems: 'center' }}>
              ✓ 6 Formats Synthesized
            </span>
          </div>
        </div>
      </div>

      {/* Platform Tabs */}
      <div className="tabs" style={{ marginBottom: 'var(--space-4)' }}>
        {[
          { key: 'linkedin', label: 'LinkedIn Post', icon: '💼' },
          { key: 'x', label: 'X (Twitter) Thread', icon: '🧵' },
          { key: 'newsletter', label: 'Email Newsletter', icon: '✉' },
          { key: 'carousel', label: 'Social Carousel (Slides)', icon: '📑' },
          { key: 'video_script', label: 'Shorts / Reels Script', icon: '🎬' },
          { key: 'instagram', label: 'Instagram Caption', icon: '📷' },
        ].map((item) => (
          <button
            key={item.key}
            className={`tab ${activePlatform === item.key ? 'active' : ''}`}
            onClick={() => setActivePlatform(item.key as Platform)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Repurposed Content Card */}
      <div className="card" style={{ maxWidth: 840 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, fontFamily: 'var(--font-serif)' }}>
              Generated Output for {activePlatform.toUpperCase()}
            </h3>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              Optimized for platform formatting, hashtags, and reading rhythm
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={handleCopy}>
              {copied ? '✓ Copied!' : '📋 Copy Content'}
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => alert(`Pushing to ${activePlatform}...`)}>
              Publish to Channel
            </button>
          </div>
        </div>

        <div style={{
          background: 'var(--surface-app)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-5)',
          fontSize: 14,
          lineHeight: 1.7,
          color: 'var(--color-text-primary)',
          whiteSpace: 'pre-wrap',
          fontFamily: activePlatform === 'video_script' || activePlatform === 'carousel' ? 'monospace' : 'var(--font-ui), sans-serif',
        }}>
          {mockContent[activePlatform]}
        </div>
      </div>
    </DashboardLayout>
  );
}
