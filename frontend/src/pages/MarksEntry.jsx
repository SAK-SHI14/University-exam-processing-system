import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, AlertCircle, CheckCircle, Loader, RefreshCw } from 'lucide-react';

const MarksEntry = () => {
    const [students, setStudents] = useState([]);
    const [exams, setExams] = useState([]);
    const [loadingDropdowns, setLoadingDropdowns] = useState(true);
    const [dropdownError, setDropdownError] = useState(null);

    const [formData, setFormData] = useState({
        student_id: '',
        exam_id: '',
        marks_obtained: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    // Selected exam info for validation display
    const selectedExam = exams.find(e => e.exam_id === formData.exam_id);

    const loadDropdowns = async () => {
        setLoadingDropdowns(true);
        setDropdownError(null);
        try {
            const [studentsRes, examsRes] = await Promise.all([
                axios.get('/api/students'),
                axios.get('/api/exams')
            ]);
            setStudents(studentsRes.data);
            setExams(examsRes.data);
        } catch (err) {
            setDropdownError('Could not load data. Is the API server running on port 5000?');
        } finally {
            setLoadingDropdowns(false);
        }
    };

    useEffect(() => { loadDropdowns(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setStatus({ type: '', message: '' });
        try {
            const payload = {
                student_id: formData.student_id,
                exam_id: formData.exam_id,
                marks_obtained: parseFloat(formData.marks_obtained)
            };
            const res = await axios.post('/api/results/entry', payload);
            setStatus({ type: 'success', message: res.data.message || 'Marks recorded and GPA re-calculated!' });
            setFormData(prev => ({ ...prev, marks_obtained: '' }));
        } catch (err) {
            setStatus({ type: 'error', message: err.response?.data?.error || 'Failed to enter marks. Please try again.' });
        } finally {
            setSubmitting(false);
        }
    };

    if (loadingDropdowns) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, border: '4px solid var(--border-card)', borderTop: '4px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                <p style={{ color: 'var(--text-secondary)' }}>Loading student &amp; exam data…</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    return (
        <div className="animate-fade" style={{ maxWidth: '640px', margin: '0 auto' }}>
            {dropdownError && (
                <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', borderRadius: '12px', padding: '1rem 1.5rem', marginBottom: '1.5rem', color: '#f87171', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>⚠️ {dropdownError}</span>
                    <button onClick={loadDropdowns} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RefreshCw size={16} /> Retry
                    </button>
                </div>
            )}

            <div className="card">
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ color: 'white', fontSize: '1.4rem', fontWeight: 700 }}>Marks Entry Engine</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        Faculty portal — submit marks to auto-compute grade, SGPA &amp; CGPA
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Student Dropdown */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                            Select Student
                        </label>
                        <select
                            className="premium-input"
                            value={formData.student_id}
                            onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                            required
                        >
                            <option value="">— Choose a student —</option>
                            {students.map(s => (
                                <option key={s.student_id} value={s.student_id}>
                                    {s.roll_number} — {s.first_name} {s.last_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Exam Dropdown */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                            Select Examination
                        </label>
                        <select
                            className="premium-input"
                            value={formData.exam_id}
                            onChange={(e) => setFormData({ ...formData, exam_id: e.target.value })}
                            required
                        >
                            <option value="">— Choose an exam —</option>
                            {exams.map(ex => (
                                <option key={ex.exam_id} value={ex.exam_id}>
                                    {ex.course_code} • {ex.type} • {ex.term} {ex.academic_year} (Max: {ex.max_marks})
                                </option>
                            ))}
                        </select>
                        {selectedExam && (
                            <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '0.25rem' }}>
                                <span style={{ color: 'var(--accent-primary)' }}>
                                    {selectedExam.course_name}
                                </span>
                                {' '}— Max Marks: <strong style={{ color: 'white' }}>{selectedExam.max_marks}</strong>
                            </div>
                        )}
                    </div>

                    {/* Marks Input */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                            Marks Obtained {selectedExam ? `(0 – ${selectedExam.max_marks})` : ''}
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            max={selectedExam?.max_marks || undefined}
                            className="premium-input"
                            value={formData.marks_obtained}
                            onChange={(e) => setFormData({ ...formData, marks_obtained: e.target.value })}
                            placeholder="Enter marks (e.g. 75.50)"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={submitting}
                        style={{ height: '52px', justifyContent: 'center', marginTop: '0.5rem', fontSize: '1rem' }}
                    >
                        {submitting
                            ? <><Loader size={20} style={{ animation: 'spin 0.8s linear infinite' }} /> Processing…</>
                            : <><Save size={20} /> Submit &amp; Compute GPA</>
                        }
                    </button>
                </form>

                {status.message && (
                    <div style={{
                        marginTop: '2rem',
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: status.type === 'success' ? 'var(--accent-success)' : '#f87171',
                        border: `1px solid ${status.type === 'success' ? 'var(--accent-success)' : '#ef4444'}`
                    }}>
                        {status.type === 'success' ? <CheckCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} /> : <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />}
                        <span>{status.message}</span>
                    </div>
                )}
            </div>

            <style>{`
                .premium-input {
                    width: 100%;
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid var(--border-card);
                    padding: 0.9rem 1rem;
                    border-radius: 12px;
                    color: white;
                    font-family: inherit;
                    font-size: 0.95rem;
                    transition: var(--transition-smooth);
                    appearance: none;
                    -webkit-appearance: none;
                }
                .premium-input:focus {
                    outline: none;
                    border-color: var(--accent-primary);
                    background: rgba(255, 255, 255, 0.08);
                    box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
                }
                .premium-input option {
                    background: #1e1e2e;
                    color: white;
                }
                .premium-input::placeholder { color: var(--text-secondary); }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
};

export default MarksEntry;
