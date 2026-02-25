import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, UserCircle, ArrowRight, Loader } from 'lucide-react';
import axios from 'axios';

const SearchStudent = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        setError(null);
        setSearched(true);
        try {
            const res = await axios.get(`/api/students/search?roll=${encodeURIComponent(query.trim())}`);
            setResults(res.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Search failed. Is the backend running?');
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade">
            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Student Search Registry</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    Search by roll number to retrieve a student's academic record
                </p>

                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={20} style={{
                            position: 'absolute', left: '1rem', top: '50%',
                            transform: 'translateY(-50%)', color: 'var(--text-secondary)', pointerEvents: 'none'
                        }} />
                        <input
                            type="text"
                            className="premium-input"
                            style={{ paddingLeft: '3rem' }}
                            placeholder="Enter Roll Number (e.g., S001, S002…)"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? <Loader size={18} style={{ animation: 'spin 0.8s linear infinite' }} /> : <Search size={18} />}
                        {loading ? 'Searching…' : 'Search'}
                    </button>
                </form>

                {error && (
                    <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', color: '#f87171' }}>
                        ⚠️ {error}
                    </div>
                )}

                {searched && !loading && results.length === 0 && !error && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        <UserCircle size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                        <p>No student found matching "<strong style={{ color: 'var(--accent-primary)' }}>{query}</strong>"</p>
                    </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {results.map((student) => (
                        <div
                            key={student.student_id}
                            className="card"
                            style={{ background: 'rgba(255,255,255,0.02)', cursor: 'pointer', padding: '1.25rem 1.5rem', margin: 0 }}
                            onClick={() => navigate(`/transcript/${student.student_id}`)}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1.25rem', fontWeight: 700, flexShrink: 0
                                }}>
                                    {student.first_name[0]}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ color: 'var(--text-primary)', marginBottom: '0.25rem', fontSize: '1rem' }}>
                                        {student.first_name} {student.last_name}
                                    </h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                        Roll: <strong style={{ color: 'var(--accent-primary)' }}>{student.roll_number}</strong> • {student.email}
                                    </p>
                                </div>
                                <span style={{
                                    padding: '0.3rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem',
                                    background: student.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                                    color: student.status === 'Active' ? 'var(--accent-success)' : '#f87171',
                                    border: `1px solid ${student.status === 'Active' ? 'var(--accent-success)' : '#ef4444'}`,
                                    fontWeight: 600
                                }}>
                                    {student.status}
                                </span>
                                <ArrowRight size={20} color="var(--text-secondary)" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .premium-input {
                    width: 100%;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid var(--border-card);
                    padding: 1rem;
                    border-radius: 12px;
                    color: var(--text-primary);
                    font-family: inherit;
                    font-size: 1rem;
                    transition: var(--transition-smooth);
                }
                [data-theme="light"] .premium-input {
                    background: rgba(0, 0, 0, 0.04);
                    color: #0f172a;
                }
                .premium-input:focus {
                    outline: none;
                    border-color: var(--accent-primary);
                    background: rgba(99, 102, 241, 0.06);
                    box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
                }
                .premium-input::placeholder { color: var(--text-secondary); }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default SearchStudent;
