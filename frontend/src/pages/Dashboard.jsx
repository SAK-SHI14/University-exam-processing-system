import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, Users, Award, BookOpen, Medal, Snowflake } from 'lucide-react';
import { StudentsListModal, CoursesListModal } from '../components/DataModals';

const GRADE_META = {
    'O': { color: '#10b981', label: 'O (90+)' },
    'A+': { color: '#6366f1', label: 'A+ (80+)' },
    'A': { color: '#818cf8', label: 'A (70+)' },
    'B+': { color: '#f59e0b', label: 'B+ (60+)' },
    'B': { color: '#fb923c', label: 'B (50+)' },
    'C': { color: '#94a3b8', label: 'C (40+)' },
    'F': { color: '#ef4444', label: 'F (<40)' },
};

const CGPA_BARS = [
    { key: 'outstanding', label: '9–10', color: '#10b981' },
    { key: 'excellent', label: '8–9', color: '#6366f1' },
    { key: 'good', label: '7–8', color: '#818cf8' },
    { key: 'average', label: '6–7', color: '#f59e0b' },
    { key: 'below_avg', label: '5–6', color: '#fb923c' },
    { key: 'poor', label: '<5', color: '#ef4444' },
];

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [toppers, setToppers] = useState([]);
    const [grades, setGrades] = useState([]);
    const [cgpaDist, setCgpaDist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showStudents, setShowStudents] = useState(false);
    const [showCourses, setShowCourses] = useState(false);

    useEffect(() => {
        Promise.all([
            axios.get('/api/dashboard/stats'),
            axios.get('/api/dashboard/toppers'),
            axios.get('/api/dashboard/grade-distribution'),
            axios.get('/api/dashboard/cgpa-distribution'),
        ]).then(([s, t, g, c]) => {
            setStats(s.data); setToppers(t.data); setGrades(g.data); setCgpaDist(c.data);
        }).catch(err => {
            setError('Cannot reach the API server. Make sure it is running on port 5000.');
        }).finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '1rem' }}>
            <div style={{ width: 48, height: 48, border: '4px solid var(--border-card)', borderTop: '4px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: 'var(--text-secondary)' }}>Loading Winter 2025-26 data…</p>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
    );

    // Max height for bar chart
    const maxGrade = Math.max(...grades.map(g => parseInt(g.count)), 1);
    const maxCgpa = cgpaDist ? Math.max(...CGPA_BARS.map(b => parseInt(cgpaDist[b.key] || 0)), 1) : 1;

    return (
        <div className="animate-fade">
            {error && (
                <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', borderRadius: '12px', padding: '1rem 1.5rem', marginBottom: '1.5rem', color: '#f87171' }}>
                    ⚠️ {error}
                </div>
            )}

            {/* ---- Stats Row ---- */}
            <div className="stats-grid">
                <StatCard icon={<TrendingUp size={22} />} label="Average CGPA" value={stats?.avgCgpa ?? '—'} accent="#6366f1" />
                <StatCard icon={<Users size={22} />} label="Registered Students" value={stats?.totalStudents ?? '—'} accent="#ec4899" clickable hint="View all" onClick={() => setShowStudents(true)} />
                <StatCard icon={<Award size={22} />} label="Passing Rate" value={stats ? `${stats.passingRate}%` : '—'} accent="#10b981" />
                <StatCard icon={<BookOpen size={22} />} label="Active Courses" value={stats?.totalCourses ?? '—'} accent="#f59e0b" clickable hint="View all" onClick={() => setShowCourses(true)} />
            </div>

            {/* ---- Charts Row ---- */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '0.5rem' }}>

                {/* Grade Distribution */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div>
                            <h3>Grade Distribution</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.2rem' }}>All students · Winter 2025-26</p>
                        </div>
                        <span style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent-primary)', padding: '0.3rem 0.75rem', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 600 }}>
                            {grades.reduce((a, g) => a + parseInt(g.count), 0)} records
                        </span>
                    </div>
                    {grades.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No grade data yet</p>
                    ) : (
                        <div>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.6rem', height: '180px', padding: '0 0.5rem' }}>
                                {grades.map(g => {
                                    const meta = GRADE_META[g.letter_grade] || { color: '#94a3b8', label: g.letter_grade };
                                    const pct = Math.round((parseInt(g.count) / maxGrade) * 100);
                                    return (
                                        <div key={g.letter_grade} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', height: '100%', justifyContent: 'flex-end' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: meta.color }}>{g.count}</span>
                                            <div title={`${meta.label}: ${g.count} students`} style={{ width: '100%', background: `linear-gradient(to top, ${meta.color}dd, ${meta.color}44)`, height: `${Math.max(pct, 4)}%`, borderRadius: '6px 6px 0 0', border: `1px solid ${meta.color}55`, transition: 'height 0.8s ease', cursor: 'default' }} />
                                        </div>
                                    );
                                })}
                            </div>
                            <div style={{ display: 'flex', gap: '0.6rem', padding: '0.5rem 0.5rem 0', borderTop: '1px solid var(--border-card)', marginTop: '0.5rem' }}>
                                {grades.map(g => {
                                    const meta = GRADE_META[g.letter_grade] || { color: '#94a3b8', label: g.letter_grade };
                                    return (
                                        <div key={g.letter_grade} style={{ flex: 1, textAlign: 'center', fontSize: '0.68rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                                            {g.letter_grade}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* CGPA Distribution */}
                <div className="card">
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3>CGPA Distribution</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.2rem' }}>Student performance bands</p>
                    </div>
                    {!cgpaDist ? (
                        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No data yet</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {CGPA_BARS.map(bar => {
                                const val = parseInt(cgpaDist[bar.key] || 0);
                                const total = Object.values(cgpaDist).reduce((a, v) => a + parseInt(v || 0), 0);
                                const pct = total > 0 ? Math.round((val / total) * 100) : 0;
                                return (
                                    <div key={bar.key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <span style={{ width: 36, fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'right', flexShrink: 0 }}>{bar.label}</span>
                                        <div style={{ flex: 1, height: 22, background: 'var(--border-card)', borderRadius: '6px', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${Math.max(pct, val > 0 ? 2 : 0)}%`, background: `linear-gradient(90deg, ${bar.color}cc, ${bar.color}88)`, borderRadius: '6px', transition: 'width 0.8s ease' }} />
                                        </div>
                                        <span style={{ width: 32, fontSize: '0.78rem', fontWeight: 700, color: bar.color, textAlign: 'right' }}>{val}</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* ---- Bottom Row: Top Performers + Term Info ---- */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>

                {/* Top Performers */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Medal size={18} color="var(--accent-warning)" /> Top Performers
                        </h3>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>By SGPA</span>
                    </div>
                    {toppers.length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No transcript data yet.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {toppers.slice(0, 8).map((t, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.65rem 0.85rem', background: 'rgba(99,102,241,0.04)', border: '1px solid var(--border-card)', borderRadius: '10px' }}>
                                    <span style={{ width: 26, height: 26, borderRadius: '50%', background: i === 0 ? 'linear-gradient(45deg,#f59e0b,#fbbf24)' : i === 1 ? 'linear-gradient(45deg,#94a3b8,#cbd5e1)' : i === 2 ? 'linear-gradient(45deg,#92400e,#b45309)' : 'rgba(99,102,241,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.68rem', fontWeight: 800, color: i < 3 ? 'white' : 'var(--text-secondary)', flexShrink: 0 }}>{i + 1}</span>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{t.first_name} {t.last_name}</div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.73rem' }}>{t.roll_number} · {t.term} {t.academic_year}</div>
                                    </div>
                                    <span style={{ fontWeight: 800, color: 'var(--accent-primary)', fontSize: '1rem' }}>{parseFloat(t.sgpa).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Term Info */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <Snowflake size={18} color="#818cf8" />
                        <h3>Term Overview</h3>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {[
                            { label: 'Academic Year', val: '2025-2026' },
                            { label: 'Current Term', val: '❄️ Winter' },
                            { label: 'Term Start', val: '01 Nov 2025' },
                            { label: 'Term End', val: '31 Mar 2026' },
                            { label: 'Endterms From', val: '10 Mar 2026' },
                            { label: 'Results By', val: '25 Mar 2026' },
                        ].map(({ label, val }) => (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.55rem 0', borderBottom: '1px solid var(--border-card)' }}>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{label}</span>
                                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* ---- Modals ---- */}
            {showStudents && <StudentsListModal onClose={() => setShowStudents(false)} />}
            {showCourses && <CoursesListModal onClose={() => setShowCourses(false)} />}
        </div>
    );
}

function StatCard({ icon, label, value, accent, clickable, hint, onClick }) {
    return (
        <div
            className="card"
            onClick={clickable ? onClick : undefined}
            style={{ cursor: clickable ? 'pointer' : 'default', position: 'relative', overflow: 'hidden' }}
        >
            {clickable && (
                <span style={{
                    position: 'absolute', top: '0.85rem', right: '0.85rem',
                    fontSize: '0.68rem', color: accent, fontWeight: 700,
                    background: `${accent}18`, padding: '0.2rem 0.55rem',
                    borderRadius: '6px', border: `1px solid ${accent}44`,
                }}>↗ {hint}</span>
            )}
            <div style={{ color: accent, marginBottom: '0.75rem' }}>{icon}</div>
            <div className="stat-value" style={{ fontSize: '1.9rem', marginBottom: '0.2rem' }}>{value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>{label}</div>
        </div>
    );
}
