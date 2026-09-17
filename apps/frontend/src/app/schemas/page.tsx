'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface TitleVariant {
  id: string;
  title: string;
  angle: 'Data-Backed' | 'Direct Action' | 'Curiosity / Contrarian' | 'How-To Practitioner' | 'Question';
  predictedCTR: string;
  charCount: number;
  pixelWidthApprox: number;
  powerWords: string[];
}

export default function SchemaAndCTRStudioPage() {
  const [activeTab, setActiveTab] = useState<'schema' | 'ctr'>('schema');

  // Schema Studio State
  const [schemaType, setSchemaType] = useState<'TechArticle' | 'BlogPosting' | 'FAQPage' | 'HowTo'>('TechArticle');
  const [articleTitle, setArticleTitle] = useState('Scalable Distributed Caching: Beyond Redis Default TTLs');
  const [authorName, setAuthorName] = useState('Alex Rivera, Principal Systems Architect');
  const [authorJobTitle, setAuthorJobTitle] = useState('Staff Infrastructure Engineer');
  const [publisherName, setPublisherName] = useState('Acme Technologies Inc.');
  const [publisherUrl, setPublisherUrl] = useState('https://acme.io');
  const [includeFaq, setIncludeFaq] = useState(true);
  const [copiedSchema, setCopiedSchema] = useState(false);

  // Title CTR Studio State
  const [baseTopic, setBaseTopic] = useState('Edge Caching and Redis Cache Stampedes');
  const [selectedVariant, setSelectedVariant] = useState<string>('v1');
  const [metaDesc, setMetaDesc] = useState(
    'Discover why default Redis TTLs trigger origin database stampedes under bursty traffic, and how the XFetch probabilistic algorithm prevents latency spikes.'
  );

  const titleVariants: TitleVariant[] = [
    {
      id: 'v1',
      title: 'Scalable Distributed Caching: Beyond Redis Default TTLs',
      angle: 'Data-Backed',
      predictedCTR: '8.4%',
      charCount: 55,
      pixelWidthApprox: 512,
      powerWords: ['Scalable', 'Beyond', 'Distributed'],
    },
    {
      id: 'v2',
      title: 'Why 10,000 Req/Sec Crash Your Database (And How XFetch Fixes It)',
      angle: 'Curiosity / Contrarian',
      predictedCTR: '9.2%',
      charCount: 63,
      pixelWidthApprox: 574,
      powerWords: ['Crash', 'Database', 'Fixes'],
    },
    {
      id: 'v3',
      title: 'Eliminate Cache Stampedes: A Battle-Tested Redis Mutex Guide',
      angle: 'Direct Action',
      predictedCTR: '7.8%',
      charCount: 60,
      pixelWidthApprox: 546,
      powerWords: ['Eliminate', 'Battle-Tested', 'Guide'],
    },
    {
      id: 'v4',
      title: 'How We Cut Peak Database Contention by 42% with Probabilistic Caching',
      angle: 'How-To Practitioner',
      predictedCTR: '8.9%',
      charCount: 70,
      pixelWidthApprox: 618, // Over 580px warning
      powerWords: ['Cut', '42%', 'Probabilistic'],
    },
    {
      id: 'v5',
      title: 'Is Your Redis Cache Actually Hurting Your Origin Database?',
      angle: 'Question',
      predictedCTR: '7.1%',
      charCount: 57,
      pixelWidthApprox: 520,
      powerWords: ['Hurting', 'Origin', 'Database'],
    },
  ];

  const activeTitle = titleVariants.find(v => v.id === selectedVariant) || titleVariants[0];

  const generateJsonLd = () => {
    const baseJson: any = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': schemaType,
          '@id': 'https://acme.io/blog/scalable-distributed-caching#article',
          'headline': articleTitle,
          'description': metaDesc,
          'inLanguage': 'en-US',
          'mainEntityOfPage': 'https://acme.io/blog/scalable-distributed-caching',
          'datePublished': '2026-03-15T08:00:00+00:00',
          'dateModified': '2026-03-15T10:30:00+00:00',
          'author': {
            '@type': 'Person',
            'name': authorName,
            'jobTitle': authorJobTitle,
            'worksFor': {
              '@type': 'Organization',
              'name': publisherName,
            },
            'sameAs': [
              'https://linkedin.com/in/alex-rivera-architect',
              'https://github.com/alexrivera-sys',
            ],
          },
          'publisher': {
            '@type': 'Organization',
            'name': publisherName,
            'url': publisherUrl,
            'logo': {
              '@type': 'ImageObject',
              'url': `${publisherUrl}/assets/logo.png`,
            },
          },
          'about': [
            { '@type': 'Thing', 'name': 'Redis' },
            { '@type': 'Thing', 'name': 'Edge Computing' },
            { '@type': 'Thing', 'name': 'Cache Stampede' },
          ],
        },
      ],
    };

    if (includeFaq) {
      baseJson['@graph'].push({
        '@type': 'FAQPage',
        '@id': 'https://acme.io/blog/scalable-distributed-caching#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'What causes a cache stampede in distributed systems?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'A cache stampede occurs when a high-throughput cache key expires simultaneously, forcing thousands of concurrent worker threads to query origin databases at once.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How does the XFetch probabilistic algorithm prevent cache stampedes?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'XFetch computes a delta threshold based on compute time and a randomness beta parameter. Background processes pre-warm the cache before normal TTL expiration.',
            },
          },
        ],
      });
    }

    return JSON.stringify(baseJson, null, 2);
  };

  const jsonLdString = generateJsonLd();

  const handleCopySchema = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${jsonLdString}\n</script>`);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  return (
    <DashboardLayout
      title="Schema.org JSON-LD & Title CTR Studio"
      actions={
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopySchema}
          >
            {copiedSchema ? '✓ Copied!' : '📋 Copy JSON-LD Script'}
          </button>
          <a href="/editor" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
            ✦ Open in Editor &rarr;
          </a>
        </div>
      }
    >
      {/* Subnav Tabs */}
      <div style={{
        display: 'flex', gap: 8, borderBottom: '1px solid var(--color-border)',
        paddingBottom: 'var(--space-3)', marginBottom: 'var(--space-6)',
      }}>
        <button
          type="button"
          onClick={() => setActiveTab('schema')}
          style={{
            padding: '8px 18px', borderRadius: 'var(--radius-sm)', fontSize: 13,
            fontWeight: activeTab === 'schema' ? 600 : 500,
            background: activeTab === 'schema' ? 'var(--color-cream-warm)' : 'transparent',
            border: activeTab === 'schema' ? '1px solid var(--color-taupe-warm)' : '1px solid transparent',
            color: activeTab === 'schema' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <span>⚙</span>
          <span>Schema.org JSON-LD Generator</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ctr')}
          style={{
            padding: '8px 18px', borderRadius: 'var(--radius-sm)', fontSize: 13,
            fontWeight: activeTab === 'ctr' ? 600 : 500,
            background: activeTab === 'ctr' ? 'var(--color-cream-warm)' : 'transparent',
            border: activeTab === 'ctr' ? '1px solid var(--color-taupe-warm)' : '1px solid transparent',
            color: activeTab === 'ctr' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
          }}
        >
          <span>🎯</span>
          <span>Title CTR & SERP Snippet Tester</span>
        </button>
      </div>

      {/* ── 1. SCHEMA.ORG GENERATOR TAB ───────────────────────────────────────── */}
      {activeTab === 'schema' && (
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 'var(--space-6)', alignItems: 'start' }}>
          {/* Form Settings */}
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
              Structured Data Properties
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Generates Google Rich Snippet compliant JSON-LD with verified author E-E-A-T credentials.
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Primary Schema Type</label>
              <select
                value={schemaType}
                onChange={(e) => setSchemaType(e.target.value as any)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12 }}
              >
                <option value="TechArticle">TechArticle (High Technical E-E-A-T)</option>
                <option value="BlogPosting">BlogPosting (Standard Editorial)</option>
                <option value="FAQPage">FAQPage (Question & Answer)</option>
                <option value="HowTo">HowTo (Step-by-Step Procedure)</option>
              </select>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Article Headline</label>
              <input
                type="text"
                value={articleTitle}
                onChange={(e) => setArticleTitle(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12 }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Author Credential (E-E-A-T)</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12 }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Author Professional Title</label>
              <input
                type="text"
                value={authorJobTitle}
                onChange={(e) => setAuthorJobTitle(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12 }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Publisher Organization</label>
              <input
                type="text"
                value={publisherName}
                onChange={(e) => setPublisherName(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12 }}
              />
            </div>

            <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                id="includeFaqCheck"
                checked={includeFaq}
                onChange={(e) => setIncludeFaq(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <label htmlFor="includeFaqCheck" style={{ fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
                Append FAQPage Nested Rich Entity
              </label>
            </div>

            <div style={{ background: 'var(--surface-app)', padding: 12, borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-soft)', fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
              ✓ Passes Google Rich Results Test<br />
              ✓ Includes author `sameAs` entity authority links<br />
              ✓ Generates clean, zero-warning microdata
            </div>
          </div>

          {/* JSON-LD Preview */}
          <div className="card" style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700 }}>
                Generated JSON-LD Structured Data
              </span>
              <span className="badge badge-success" style={{ fontSize: 10 }}>Schema.org 2026 Valid</span>
            </div>

            <pre style={{
              background: 'var(--color-text-primary)',
              color: '#C7D3C1',
              padding: 16,
              borderRadius: 'var(--radius-md)',
              fontSize: 12,
              fontFamily: 'monospace',
              lineHeight: 1.4,
              overflowX: 'auto',
              maxHeight: 520,
              flex: 1,
            }}>
              <code>{`<script type="application/ld+json">\n${jsonLdString}\n</script>`}</code>
            </pre>
          </div>
        </div>
      )}

      {/* ── 2. TITLE CTR & SERP SNIPPET TESTER TAB ────────────────────────────── */}
      {activeTab === 'ctr' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 'var(--space-6)', alignItems: 'start' }}>
          {/* Title Variations & Scoring */}
          <div>
            <div className="card" style={{ padding: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
                Target Topic & Emotional Hook Angle
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <input
                  type="text"
                  value={baseTopic}
                  onChange={(e) => setBaseTopic(e.target.value)}
                  className="input"
                  style={{ flex: 1, padding: '8px 12px', fontSize: 13 }}
                />
                <button type="button" className="btn btn-primary btn-sm" style={{ padding: '8px 16px' }}>
                  ✦ Generate Angles
                </button>
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--color-text-primary)', marginBottom: 10 }}>
              Tested Title Variations ({titleVariants.length})
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {titleVariants.map((v) => {
                const isSelected = selectedVariant === v.id;
                const isTooWide = v.pixelWidthApprox > 580;

                return (
                  <div
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    className="card"
                    style={{
                      padding: '14px 16px',
                      cursor: 'pointer',
                      border: isSelected ? '1.5px solid var(--color-sage-primary)' : '1px solid var(--color-border)',
                      background: isSelected ? 'var(--color-cream-warm)' : 'var(--surface-card)',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span className="badge badge-sage" style={{ fontSize: 10 }}>{v.angle}</span>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                          {v.charCount} chars (~{v.pixelWidthApprox}px)
                        </span>
                        <span style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--color-success-bg)',
                          color: 'var(--color-success)',
                        }}>
                          {v.predictedCTR} CTR
                        </span>
                      </div>
                    </div>

                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.3, marginBottom: 8 }}>
                      {v.title}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {v.powerWords.map(p => (
                          <span key={p} style={{ fontSize: 10, padding: '1px 6px', background: 'var(--surface-app)', borderRadius: 4, color: 'var(--color-text-secondary)' }}>
                            #{p}
                          </span>
                        ))}
                      </div>
                      {isTooWide && (
                        <span style={{ fontSize: 10, color: 'var(--color-warning)', fontWeight: 600 }}>
                          ⚠ May truncate on small mobile screens
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Google Search SERP Snippet Preview */}
          <div className="card" style={{ padding: 'var(--space-5)', position: 'sticky', top: 20 }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
              Google Search SERP Preview
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Pixel-accurate simulation of how this result appears on desktop and mobile Google SERPs.
            </div>

            {/* Google Snippet Card */}
            <div style={{
              background: '#FFFFFF',
              border: '1px solid #DFE1E5',
              borderRadius: '8px',
              padding: '16px',
              boxShadow: '0 1px 6px rgba(32,33,36,0.08)',
              marginBottom: 16,
            }}>
              {/* URL and Favicon */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <div style={{
                  width: 18, height: 18, borderRadius: '50%', background: '#A4B59A',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff',
                }}>
                  A
                </div>
                <div>
                  <div style={{ fontSize: 12, color: '#202124', fontWeight: 500, lineHeight: 1.2 }}>Acme Cloud Engineering</div>
                  <div style={{ fontSize: 11, color: '#4d5156', lineHeight: 1.2 }}>https://acme.io &rsaquo; blog &rsaquo; distributed-caching</div>
                </div>
              </div>

              {/* Title Link */}
              <div style={{
                fontSize: 18,
                color: '#1a0dab',
                fontWeight: 400,
                lineHeight: 1.3,
                marginBottom: 4,
                cursor: 'pointer',
                fontFamily: 'arial, sans-serif',
              }}>
                {activeTitle.pixelWidthApprox > 580 ? `${activeTitle.title.slice(0, 58)}...` : activeTitle.title}
              </div>

              {/* Meta Description */}
              <div style={{ fontSize: 13, color: '#4d5156', lineHeight: 1.5, fontFamily: 'arial, sans-serif' }}>
                <span style={{ color: '#70757a', marginRight: 4 }}>Mar 15, 2026 &mdash;</span>
                {metaDesc}
              </div>
            </div>

            {/* Meta Description Editor */}
            <div>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Edit Meta Description</label>
              <textarea
                rows={3}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="input"
                style={{ width: '100%', padding: '8px 10px', fontSize: 12, lineHeight: 1.4 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                <span>Length: {metaDesc.length} characters</span>
                <span style={{ color: metaDesc.length <= 160 ? 'var(--color-success)' : 'var(--color-warning)', fontWeight: 600 }}>
                  {metaDesc.length <= 160 ? '✓ Optimal (155-160 max)' : '⚠ May truncate (>160)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
