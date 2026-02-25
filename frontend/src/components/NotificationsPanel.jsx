import React, { useState } from 'react';
import { X, Bell, CheckCircle, AlertCircle, Info, Calendar, Award } from 'lucide-react';

const NOTIFICATIONS = [
    {
        id: 1, type: 'exam', read: false,
        title: 'CS303 Endterm — Commencing Soon',
        body: 'Operating Systems Endterm exam begins on 12 March 2026 at 09:00 in Room 103. All registered students must carry their hall tickets.',
        time: '2 hours ago',
        icon: Calendar, color: '#6366f1',
    },
    {
        id: 2, type: 'exam', read: false,
        title: 'MATH201 Endterm — 13 March 2026',
        body: 'Discrete Mathematics Endterm scheduled for 13 March 2026, 09:00–12:00 in Room 104. No re-scheduling will be permitted.',
        time: '5 hours ago',
        icon: Calendar, color: '#ec4899',
    },
    {
        id: 3, type: 'result', read: false,
        title: '🎉 CS301 Results Announced!',
        body: 'Database Management Systems Midterm results have been published. Students may view their marks and computed grades on the Transcript page.',
        time: 'Yesterday',
        icon: Award, color: '#10b981',
    },
    {
        id: 4, type: 'result', read: true,
        title: 'CS302 Midterm Results Live',
        body: 'Computer Networks Midterm scores are now visible in each student transcript. SGPA has been recalculated accordingly.',
        time: '2 days ago',
        icon: Award, color: '#10b981',
    },
    {
        id: 5, type: 'info', read: true,
        title: 'Winter 2025-26 Schedule Released',
        body: 'The complete examination timetable for Winter Term 2025-26 has been published. Please review all exam dates and venues.',
        time: '3 days ago',
        icon: Info, color: '#f59e0b',
    },
    {
        id: 6, type: 'info', read: true,
        title: 'Marks Submission Deadline',
        body: 'Faculty must submit all internal assessment marks for Winter 2025-26 by 28 February 2026. Late submissions will not be accepted.',
        time: '4 days ago',
        icon: AlertCircle, color: '#ef4444',
    },
    {
        id: 7, type: 'exam', read: true,
        title: 'CS301 Endterm — 10 March 2026',
        body: 'Database Management Systems Endterm will be held in Room 101. Duration: 3 hours. Syllabus covers all units including transactions and recovery.',
        time: '5 days ago',
        icon: Calendar, color: '#6366f1',
    },
];

export default function NotificationsPanel({ onClose }) {
    const [notifs, setNotifs] = useState(NOTIFICATIONS);

    const unreadCount = notifs.filter(n => !n.read).length;

    const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
    const markRead = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x));

    return (
        <>
            <div className="panel-overlay" onClick={onClose} />
            <div className="slide-panel">
                {/* Header */}
                <div style={{ padding: '1.75rem 1.5rem 1rem', borderBottom: '1px solid var(--border-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: 'var(--bg-panel)', zIndex: 10 }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Bell size={20} color="var(--accent-primary)" />
                            <h2 style={{ margin: 0 }}>Notifications</h2>
                            {unreadCount > 0 && (
                                <span style={{ background: 'var(--accent-primary)', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.55rem', borderRadius: '20px' }}>
                                    {unreadCount} new
                                </span>
                            )}
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '0.25rem' }}>
                            Winter Term 2025-26 · Academic Updates
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        {unreadCount > 0 && (
                            <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>
                                Mark all read
                            </button>
                        )}
                        <button className="icon-btn" onClick={onClose}><X size={18} /></button>
                    </div>
                </div>

                {/* List */}
                <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {notifs.map(n => {
                        const Icon = n.icon;
                        return (
                            <div
                                key={n.id}
                                onClick={() => markRead(n.id)}
                                style={{
                                    padding: '1rem 1.1rem', borderRadius: '14px', cursor: 'pointer',
                                    border: `1px solid ${n.read ? 'var(--border-card)' : 'rgba(99,102,241,0.3)'}`,
                                    background: n.read ? 'var(--bg-card)' : 'rgba(99,102,241,0.06)',
                                    transition: 'all 0.2s', position: 'relative',
                                }}
                            >
                                {!n.read && (
                                    <span style={{ position: 'absolute', top: 12, right: 12, width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-primary)' }} />
                                )}
                                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                                    <div style={{ width: 36, height: 36, borderRadius: '10px', background: `${n.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Icon size={18} color={n.color} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: n.read ? 500 : 700, fontSize: '0.88rem', marginBottom: '0.3rem', color: 'var(--text-primary)' }}>{n.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.4rem' }}>{n.body}</div>
                                        <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', opacity: 0.7 }}>{n.time}</div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
