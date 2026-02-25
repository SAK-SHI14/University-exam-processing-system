import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Printer, Download, ShieldCheck, ArrowLeft } from 'lucide-react';

const gradeColors = {
    'O': { bg: 'rgba(16,185,129,0.2)', color: '#10b981', border: '#10b981' },
    'A+': { bg: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '#818cf8' },
    'A': { bg: 'rgba(99,102,241,0.15)', color: '#a5b4fc', border: '#6366f1' },
    'B+': { bg: 'rgba(245,158,11,0.2)', color: '#fbbf24', border: '#f59e0b' },
    'B': { bg: 'rgba(245,158,11,0.15)', color: '#fcd34d', border: '#f59e0b' },
    'C': { bg: 'rgba(148,163,184,0.2)', color: '#cbd5e1', border: '#94a3b8' },
    'F': { bg: 'rgba(239,68,68,0.2)', color: '#f87171', border: '#ef4444' },
};

const TranscriptView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await axios.get(`/api/transcripts/${id}`);
                setData(res.data);
            } catch (err) {
                if (err.response?.status === 404) {
                    setError('Student record not found.');
                } else {
                    setError(err.response?.data?.error || 'Failed to load transcript. Is the API running?');
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, border: '4px solid var(--border-card)', borderTop: '4px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <p style={{ color: 'var(--text-secondary)' }}>Fetching transcript…</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', borderRadius: '16px', padding: '2rem', textAlign: 'center', color: '#f87171' }}>
                    <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>⚠️ {error}</p>
                    <button className="btn-primary" onClick={() => navigate(-1)} style={{ margin: '0 auto' }}>
                        <ArrowLeft size={18} /> Go Back
                    </button>
                </div>
            </div>
        );
    }

    const { student, cgpa, total_credits, history } = data;

    // Group by semester
    const bySemester = history.reduce((acc, row) => {
        const key = `${row.term} ${row.academic_year}`;
        if (!acc[key]) acc[key] = [];
        acc[key].push(row);
        return acc;
    }, {});

    return (
        <div className="animate-fade">
            <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <ArrowLeft size={16} /> Back to Search
            </button>

            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {/* Student Info Card */}
                <div className="card" style={{ flex: 1, minWidth: '280px', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ width: 80, height: 80, borderRadius: '20px', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700, flexShrink: 0 }}>
                        {student.first_name[0]}
                    </div>
                    <div>
                        <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.25rem' }}>
                            {student.first_name} {student.last_name}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Roll: <strong style={{ color: 'var(--accent-primary)' }}>{student.roll_number}</strong> • Batch {student.admission_year}
                        </p>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>{student.email}</p>
                        <span style={{
                            display: 'inline-block', marginTop: '0.75rem', padding: '0.3rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem',
                            background: student.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                            color: student.status === 'Active' ? 'var(--accent-success)' : '#f87171',
                            border: `1px solid ${student.status === 'Active' ? 'var(--accent-success)' : '#ef4444'}`,
                            fontWeight: 600
                        }}>
                            {student.status}
                        </span>
                    </div>
                </div>

                {/* CGPA Card */}
                <div className="card" style={{ width: '200px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Cumulative GPA</div>
                    <div className="stat-value" style={{ fontSize: '3rem', lineHeight: 1 }}>{parseFloat(cgpa || 0).toFixed(2)}</div>
                    <div style={{ marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                        {total_credits} credits earned
                    </div>
                    <div style={{ marginTop: '0.5rem', color: 'var(--accent-success)', fontWeight: 600, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                        <ShieldCheck size={14} /> Verified
                    </div>
                </div>
            </div>

            {history.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    <p style={{ fontSize: '1.1rem' }}>No exam results recorded yet.</p>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Use the Marks Entry page to add results for this student.</p>
                </div>
            ) : (
                Object.entries(bySemester).map(([semLabel, rows]) => {
                    const sgpa = rows[0]?.sgpa;
                    return (
                        <div key={semLabel} className="card" style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                                <h3 style={{ color: 'white' }}>{semLabel}</h3>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    {sgpa !== undefined && sgpa !== null && (
                                        <span style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)', padding: '0.3rem 0.8rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem' }}>
                                            SGPA: {parseFloat(sgpa).toFixed(2)}
                                        </span>
                                    )}
                                    <button className="btn-primary" onClick={() => window.print()} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-card)', fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
                                        <Printer size={15} /> Print
                                    </button>
                                    <button className="btn-primary" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
                                        <Download size={15} /> Export
                                    </button>
                                </div>
                            </div>

                            <table className="premium-table">
                                <thead>
                                    <tr>
                                        <th>Course</th>
                                        <th>Credits</th>
                                        <th>Total Marks</th>
                                        <th>Grade</th>
                                        <th>Grade Point</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.map((row, i) => {
                                        const gc = gradeColors[row.letter_grade] || gradeColors['C'];
                                        return (
                                            <tr key={i}>
                                                <td>
                                                    <div style={{ fontWeight: 600 }}>{row.course_code}</div>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{row.course_name}</div>
                                                </td>
                                                <td>{row.credits}</td>
                                                <td>{parseFloat(row.total_marks || 0).toFixed(1)}</td>
                                                <td>
                                                    <span style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', fontSize: '0.88rem', fontWeight: 700, display: 'inline-block', background: gc.bg, color: gc.color, border: `1px solid ${gc.border}` }}>
                                                        {row.letter_grade}
                                                    </span>
                                                </td>
                                                <td style={{ fontWeight: 700 }}>{row.grade_point}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    );
                })
            )}
        </div>
    );
};

export default TranscriptView;
