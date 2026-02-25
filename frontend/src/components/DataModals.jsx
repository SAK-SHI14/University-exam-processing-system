import React, { useState, useEffect, useRef } from 'react';
import { X, Users, Search, UserCircle, BookOpen, Building2, ChevronRight } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

/* ── Students List Modal ─────────────────────────────────── */
export function StudentsListModal({ onClose }) {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('/api/students/full-list')
            .then(r => setStudents(r.data))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const filtered = students.filter(s =>
        filter === '' ||
        s.roll_number.toLowerCase().includes(filter.toLowerCase()) ||
        `${s.first_name} ${s.last_name}`.toLowerCase().includes(filter.toLowerCase()) ||
        s.email.toLowerCase().includes(filter.toLowerCase())
    );

    const handleRowClick = (id) => { onClose(); navigate(`/transcript/${id}`); };

    return (
        <ModalShell onClose={onClose} title="Registered Students" subtitle={`${students.length} total students enrolled • Winter 2025-26`} icon={<Users size={20} color="var(--accent-primary)" />}>
            {/* Search bar inside modal */}
            <div style={{ padding: '0.75rem 1.5rem', position: 'sticky', top: 65, background: 'var(--bg-panel)', zIndex: 5, borderBottom: '1px solid var(--border-card)' }}>
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', pointerEvents: 'none' }} />
                    <input
                        className="premium-input"
                        style={{ paddingLeft: '2.5rem', padding: '0.65rem 1rem 0.65rem 2.5rem', fontSize: '0.85rem' }}
                        placeholder="Filter by name, roll or email…"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: '0.75rem 1.5rem 1.5rem' }}>
                {loading && <LoadingSpinner msg="Loading students…" />}
                {error && <ErrorBox msg={error} />}
                {!loading && !error && filtered.length === 0 && (
                    <EmptyState icon={<UserCircle size={40} />} msg="No students match your filter." />
                )}
                {!loading && !error && filtered.length > 0 && (
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 6px' }}>
                        <thead>
                            <tr>
                                {['Roll No.', 'Name', 'Email', 'Courses Enrolled', 'Status', ''].map(h => (
                                    <th key={h} style={{ textAlign: 'left', padding: '0.4rem 0.75rem', color: 'var(--text-secondary)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((s, i) => (
                                <tr
                                    key={s.student_id}
                                    onClick={() => handleRowClick(s.student_id)}
                                    style={{ cursor: 'pointer', background: i % 2 === 0 ? 'rgba(99,102,241,0.04)' : 'rgba(255,255,255,0.02)', borderRadius: '10px', transition: 'background 0.15s' }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,102,241,0.1)'}
                                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'rgba(99,102,241,0.04)' : 'rgba(255,255,255,0.02)'}
                                >
                                    <td style={{ padding: '0.7rem 0.75rem', borderRadius: '10px 0 0 10px', fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent-primary)', whiteSpace: 'nowrap' }}>{s.roll_number}</td>
                                    <td style={{ padding: '0.7rem 0.75rem', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>{s.first_name} {s.last_name}</td>
                                    <td style={{ padding: '0.7rem 0.75rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{s.email}</td>
                                    <td style={{ padding: '0.7rem 0.75rem', fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: 220 }}>
                                        {s.courses_enrolled !== 'Not enrolled'
                                            ? s.courses_enrolled.split(', ').map(c => (
                                                <span key={c} style={{ display: 'inline-block', background: 'rgba(99,102,241,0.12)', color: 'var(--accent-primary)', borderRadius: '5px', padding: '0.15rem 0.45rem', marginRight: '0.3rem', marginBottom: '0.2rem', fontSize: '0.72rem', fontWeight: 600 }}>{c.split(' – ')[0]}</span>
                                            ))
                                            : <span style={{ color: 'var(--text-secondary)', opacity: 0.5 }}>—</span>
                                        }
                                    </td>
                                    <td style={{ padding: '0.7rem 0.75rem' }}>
                                        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 700, background: s.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: s.status === 'Active' ? 'var(--accent-success)' : 'var(--accent-danger)', border: `1px solid ${s.status === 'Active' ? 'var(--accent-success)' : 'var(--accent-danger)'}` }}>
                                            {s.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '0.7rem 0.75rem', borderRadius: '0 10px 10px 0' }}>
                                        <ChevronRight size={14} color="var(--text-secondary)" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </ModalShell>
    );
}

/* ── Courses List Modal ──────────────────────────────────── */
export function CoursesListModal({ onClose }) {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        axios.get('/api/students/courses-list')
            .then(r => setCourses(r.data))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const filtered = courses.filter(c =>
        filter === '' ||
        c.course_code.toLowerCase().includes(filter.toLowerCase()) ||
        c.course_name.toLowerCase().includes(filter.toLowerCase()) ||
        c.department.toLowerCase().includes(filter.toLowerCase())
    );

    const DEPT_COLORS = {
        'Computer Science': '#6366f1',
        'Mathematics': '#10b981',
        'Electronics': '#f59e0b',
        'Physics': '#ec4899',
    };

    return (
        <ModalShell onClose={onClose} title="Active Courses" subtitle={`${courses.length} courses across all departments`} icon={<BookOpen size={20} color="var(--accent-success)" />}>
            {/* Filter */}
            <div style={{ padding: '0.75rem 1.5rem', position: 'sticky', top: 65, background: 'var(--bg-panel)', zIndex: 5, borderBottom: '1px solid var(--border-card)' }}>
                <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', pointerEvents: 'none' }} />
                    <input
                        className="premium-input"
                        style={{ paddingLeft: '2.5rem', padding: '0.65rem 1rem 0.65rem 2.5rem', fontSize: '0.85rem' }}
                        placeholder="Filter by code, name or department…"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        autoFocus
                    />
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: '0.75rem 1.5rem 1.5rem' }}>
                {loading && <LoadingSpinner msg="Loading courses…" />}
                {error && <ErrorBox msg={error} />}
                {!loading && !error && filtered.length === 0 && (
                    <EmptyState icon={<BookOpen size={40} />} msg="No courses match your filter." />
                )}
                {!loading && !error && filtered.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        {filtered.map((c, i) => {
                            const deptColor = DEPT_COLORS[c.department] || '#6366f1';
                            const enrolled = parseInt(c.total_enrolled);
                            const maxEnroll = Math.max(...filtered.map(x => parseInt(x.total_enrolled)), 1);
                            const pct = Math.round((enrolled / maxEnroll) * 100);
                            return (
                                <div key={c.course_id} style={{ padding: '1rem 1.1rem', background: i % 2 === 0 ? 'rgba(99,102,241,0.04)' : 'rgba(255,255,255,0.02)', border: '1px solid var(--border-card)', borderRadius: '12px', transition: 'background 0.15s' }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                        {/* Icon */}
                                        <div style={{ width: 40, height: 40, borderRadius: '10px', background: `${deptColor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <Building2 size={18} color={deptColor} />
                                        </div>

                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                                                <span style={{ fontWeight: 800, fontSize: '0.82rem', color: deptColor, background: `${deptColor}18`, padding: '0.15rem 0.5rem', borderRadius: '5px' }}>{c.course_code}</span>
                                                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{c.course_name}</span>
                                            </div>
                                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.77rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
                                                <span><span style={{ opacity: 0.7 }}>Dept:</span> {c.department}</span>
                                                <span><span style={{ opacity: 0.7 }}>Credits:</span> {c.credits}</span>
                                                <span><span style={{ opacity: 0.7 }}>ID:</span> <span style={{ fontFamily: 'monospace', fontSize: '0.7rem' }}>{c.course_id.split('-')[0]}…</span></span>
                                            </div>
                                            {/* Enrollment bar */}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ flex: 1, height: 6, background: 'var(--border-card)', borderRadius: '4px', overflow: 'hidden' }}>
                                                    <div style={{ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, ${deptColor}, ${deptColor}88)`, borderRadius: '4px', transition: 'width 0.6s ease' }} />
                                                </div>
                                                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: deptColor, flexShrink: 0 }}>{enrolled} students</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </ModalShell>
    );
}

/* ── Shared Modal Shell ──────────────────────────────────── */
function ModalShell({ onClose, title, subtitle, icon, children }) {
    const ref = useRef();
    // Close on backdrop click
    const onBackdrop = (e) => { if (e.target === ref.current) onClose(); };

    return (
        <div
            ref={ref}
            onClick={onBackdrop}
            style={{ position: 'fixed', inset: 0, background: 'var(--bg-overlay)', zIndex: 200, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '4vh', backdropFilter: 'blur(6px)', animation: 'fadeOverlay 0.2s ease forwards' }}
        >
            <div style={{ width: '90vw', maxWidth: 900, maxHeight: '88vh', background: 'var(--bg-panel)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-panel)', border: '1px solid var(--border-card)', animation: 'modalSlideUp 0.3s cubic-bezier(0.4,0,0.2,1) forwards' }}>
                {/* Header */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 38, height: 38, borderRadius: '10px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>{title}</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.1rem' }}>{subtitle}</p>
                        </div>
                    </div>
                    <button className="icon-btn" onClick={onClose}><X size={18} /></button>
                </div>
                {/* Scrollable content */}
                <div style={{ overflowY: 'auto', flex: 1 }}>{children}</div>
            </div>
            <style>{`
        @keyframes modalSlideUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
        </div>
    );
}

/* ── Helpers ─────────────────────────────────────────────── */
function LoadingSpinner({ msg }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, border: '3px solid var(--border-card)', borderTop: '3px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{msg}</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
    );
}
function ErrorBox({ msg }) {
    return <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid var(--accent-danger)', borderRadius: '12px', padding: '1rem', color: 'var(--accent-danger)', fontSize: '0.88rem', margin: '1rem 0' }}>⚠️ {msg}</div>;
}
function EmptyState({ icon, msg }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', gap: '0.75rem', color: 'var(--text-secondary)', opacity: 0.5 }}>
            {icon}<p>{msg}</p>
        </div>
    );
}
