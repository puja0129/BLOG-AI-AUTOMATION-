'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  dayName: string;
  time?: string;
  status: 'IDEA' | 'PLANNED' | 'IN_PRODUCTION' | 'REVIEW' | 'SCHEDULED' | 'PUBLISHED';
  author: string;
  topic: string;
  channel: string;
}

const mockEvents: CalendarEvent[] = [
  { id: 'ev-1', title: 'AI Trends in 2026: The Next Enterprise Horizon', date: '2025-01-20', dayName: 'Monday', time: '09:00 AM', status: 'SCHEDULED', author: 'Sarah Jenkins', topic: 'AI & Future', channel: 'WordPress' },
  { id: 'ev-2', title: 'Best AI Tools for Developers: 2025 Deep Dive', date: '2025-01-22', dayName: 'Wednesday', time: '11:30 AM', status: 'REVIEW', author: 'David Mercer', topic: 'Dev Tools', channel: 'Ghost' },
  { id: 'ev-3', title: 'AI Automation Guide: From Zero to Self-Publishing', date: '2025-01-24', dayName: 'Friday', time: '02:00 PM', status: 'IN_PRODUCTION', author: 'Elena Vance', topic: 'Automation', channel: 'Webhook' },
  { id: 'ev-4', title: 'Why Topical Authority Matters in the LLM Search Era', date: '2025-01-27', dayName: 'Monday', time: '10:00 AM', status: 'PLANNED', author: 'Sarah Jenkins', topic: 'SEO', channel: 'WordPress' },
  { id: 'ev-5', title: 'Content Repurposing Framework for B2B Growth', date: '2025-01-29', dayName: 'Wednesday', time: '03:00 PM', status: 'IDEA', author: 'David Mercer', topic: 'Marketing', channel: 'Ghost' },
  { id: 'ev-6', title: '10 Ways to Improve Your Content Strategy in 2025', date: '2025-01-10', dayName: 'Friday', time: '09:00 AM', status: 'PUBLISHED', author: 'Elena Vance', topic: 'Content', channel: 'WordPress' },
];

export default function ContentCalendarPage() {
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'list'>('week');
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PUBLISHED': return 'badge-success';
      case 'SCHEDULED': return 'badge-sage';
      case 'REVIEW': return 'badge-warning';
      case 'IN_PRODUCTION': return 'badge-info';
      case 'PLANNED': return 'badge-cream';
      default: return 'badge-ghost';
    }
  };

  const handleStatusChange = (id: string, newStatus: any) => {
    setEvents(events.map((e) => (e.id === id ? { ...e, status: newStatus } : e)));
  };

  return (
    <DashboardLayout
      title="Content Calendar"
      actions={
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/planner" className="btn btn-secondary btn-sm">
            ✦ AI Content Planner
          </Link>
          <Link href="/blogs/new" className="btn btn-primary btn-sm">
            + Schedule New Blog
          </Link>
        </div>
      }
    >
      <div className="page-header">
        <h1 className="page-title">Editorial Content Calendar</h1>
        <p className="page-subtitle">
          Plan, schedule, and orchestrate publications across all connected websites and channels.
        </p>
      </div>

      {/* Control Bar */}
      <div className="card" style={{ marginBottom: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: 0 }}>
            January 2025
          </h2>
          <span className="badge badge-sage">Active Publishing Schedule</span>
        </div>

        {/* View Switcher */}
        <div className="tabs" style={{ margin: 0 }}>
          <button
            className={`tab ${viewMode === 'week' ? 'active' : ''}`}
            onClick={() => setViewMode('week')}
          >
            Weekly Schedule
          </button>
          <button
            className={`tab ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => setViewMode('month')}
          >
            Monthly Grid
          </button>
          <button
            className={`tab ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List View ({events.length})
          </button>
        </div>
      </div>

      {/* WEEKLY SCHEDULE VIEW */}
      {viewMode === 'week' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 'var(--space-4)' }}>
          {['Monday (Jan 20)', 'Tuesday (Jan 21)', 'Wednesday (Jan 22)', 'Thursday (Jan 23)', 'Friday (Jan 24)'].map((dayHeader, dayIdx) => {
            const dayName = dayHeader.split(' ')[0];
            const dayEvents = events.filter((e) => e.dayName === dayName);

            return (
              <div
                key={dayHeader}
                className="card"
                style={{
                  background: 'var(--surface-app)',
                  minHeight: 340,
                  display: 'flex',
                  flexDirection: 'column',
                  padding: 'var(--space-4)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-text-primary)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: 8, marginBottom: 12 }}>
                  {dayHeader}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  {dayEvents.map((ev) => (
                    <div
                      key={ev.id}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        padding: 10,
                        boxShadow: '0 2px 6px rgba(38,49,38,0.03)',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <span className={`badge ${getStatusBadge(ev.status)}`} style={{ fontSize: 9 }}>
                          {ev.status}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{ev.time}</span>
                      </div>

                      <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--color-text-primary)', lineHeight: 1.3, marginBottom: 6 }}>
                        {ev.title}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--color-text-secondary)' }}>
                        <span>👤 {ev.author}</span>
                        <span>🌐 {ev.channel}</span>
                      </div>

                      {/* Quick stage toggle */}
                      <div style={{ marginTop: 8, borderTop: '1px solid var(--color-border-soft)', paddingTop: 6 }}>
                        <select
                          className="select"
                          style={{ padding: '2px 6px', fontSize: 10, height: 24 }}
                          value={ev.status}
                          onChange={(e) => handleStatusChange(ev.id, e.target.value)}
                        >
                          <option value="IDEA">Idea</option>
                          <option value="PLANNED">Planned</option>
                          <option value="IN_PRODUCTION">In Production</option>
                          <option value="REVIEW">Review</option>
                          <option value="SCHEDULED">Scheduled</option>
                          <option value="PUBLISHED">Published</option>
                        </select>
                      </div>
                    </div>
                  ))}

                  {dayEvents.length === 0 && (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', fontSize: 11, fontStyle: 'italic' }}>
                      No articles scheduled
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Scheduled Date</th>
                <th>Blog Topic</th>
                <th>Category</th>
                <th>Author</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((ev) => (
                <tr key={ev.id}>
                  <td>
                    <strong>{ev.dayName}</strong>, {ev.date} at {ev.time}
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{ev.title}</div>
                  </td>
                  <td>
                    <span className="badge badge-cream">{ev.topic}</span>
                  </td>
                  <td>{ev.author}</td>
                  <td>
                    <span style={{ fontSize: 12 }}>{ev.channel}</span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadge(ev.status)}`}>{ev.status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Link href="/editor" className="btn btn-ghost btn-sm" style={{ fontSize: 11, padding: '2px 8px' }}>
                        Edit Draft
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MONTH GRID VIEW */}
      {viewMode === 'month' && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <div style={{ minWidth: 540 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, textAlign: 'center', fontWeight: 600, fontSize: 12, marginBottom: 8, color: 'var(--color-text-secondary)' }}>
              <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((dayNum) => {
              const hasEvent = dayNum === 10 || dayNum === 20 || dayNum === 22 || dayNum === 24 || dayNum === 27;
              return (
                <div
                  key={dayNum}
                  style={{
                    background: hasEvent ? 'var(--color-cream-warm)' : 'var(--surface-app)',
                    border: hasEvent ? '1px solid var(--color-sage-primary)' : '1px solid var(--color-border-soft)',
                    borderRadius: 'var(--radius-sm)',
                    height: 80,
                    padding: 6,
                    fontSize: 11,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{dayNum}</span>
                  {hasEvent && (
                    <span className="badge badge-sage" style={{ fontSize: 9, alignSelf: 'flex-start' }}>
                      Article Due
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
