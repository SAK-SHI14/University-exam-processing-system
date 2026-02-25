import React, { useState } from 'react';
import { X, Sun, Moon, LogOut, User, Mail, Lock, Save, Eye, EyeOff, ChevronRight, Shield, Bell, Palette } from 'lucide-react';

export default function SettingsPanel({ onClose, theme, onThemeChange, onSignOut }) {
    const [section, setSection] = useState('main'); // main | profile | password | appearance | notifications

    const [profile, setProfile] = useState({ name: 'Prof. Sakshi', email: 'sakshi.admin@university.edu', role: 'Administrator' });
    const [editProfile, setEditProfile] = useState({ name: profile.name, email: profile.email });
    const [savedProfile, setSavedProfile] = useState(false);

    const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
    const [showPw, setShowPw] = useState(false);
    const [pwMsg, setPwMsg] = useState('');

    const [notifPrefs, setNotifPrefs] = useState({ examAlerts: true, resultAlerts: true, deadlineAlerts: true, systemAlerts: false });

    const saveProfile = () => {
        setProfile(p => ({ ...p, name: editProfile.name, email: editProfile.email }));
        setSavedProfile(true);
        setTimeout(() => setSavedProfile(false), 2000);
    };

    const savePassword = () => {
        if (!pwForm.current) return setPwMsg('Enter your current password.');
        if (pwForm.newPw.length < 6) return setPwMsg('New password must be at least 6 characters.');
        if (pwForm.newPw !== pwForm.confirm) return setPwMsg('Passwords do not match.');
        setPwMsg('✅ Password updated successfully!');
        setPwForm({ current: '', newPw: '', confirm: '' });
        setTimeout(() => setPwMsg(''), 3000);
    };

    const SettingRow = ({ icon: Icon, label, sub, onClick, danger }) => (
        <button onClick={onClick} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.9rem 1rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', color: danger ? 'var(--accent-danger)' : 'var(--text-primary)' }}>
            <div style={{ width: 36, height: 36, borderRadius: '10px', background: danger ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={18} color={danger ? 'var(--accent-danger)' : 'var(--accent-primary)'} />
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{label}</div>
                {sub && <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.1rem' }}>{sub}</div>}
            </div>
            {!danger && <ChevronRight size={16} color="var(--text-secondary)" />}
        </button>
    );

    const BackBtn = ({ label }) => (
        <button onClick={() => setSection('main')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontFamily: 'inherit', marginBottom: '1.5rem', padding: 0 }}>
            ← {label}
        </button>
    );

    const PanelHeader = () => (
        <div style={{ padding: '1.75rem 1.5rem 1rem', borderBottom: '1px solid var(--border-card)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: 'var(--bg-panel)', zIndex: 10 }}>
            <div>
                <h2 style={{ margin: 0 }}>Settings</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '0.2rem' }}>UMS Core · Administrator Portal</p>
            </div>
            <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
    );

    return (
        <>
            <div className="panel-overlay" onClick={onClose} />
            <div className="slide-panel">
                <PanelHeader />
                <div style={{ padding: '1.5rem' }}>

                    {/* ---- MAIN MENU ---- */}
                    {section === 'main' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {/* Profile card */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(236,72,153,0.1))', borderRadius: '16px', border: '1px solid rgba(99,102,241,0.2)', marginBottom: '0.5rem' }}>
                                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(45deg, #6366f1, #ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem', flexShrink: 0 }}>
                                    {profile.name[0]}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{profile.name}</div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{profile.email}</div>
                                    <div style={{ color: 'var(--accent-primary)', fontSize: '0.78rem', marginTop: '0.15rem', fontWeight: 600 }}>{profile.role}</div>
                                </div>
                            </div>

                            <SettingRow icon={User} label="Personal Details" sub="Name, email, role" onClick={() => setSection('profile')} />
                            <SettingRow icon={Lock} label="Change Password" sub="Update your security credentials" onClick={() => setSection('password')} />
                            <SettingRow icon={Palette} label="Appearance" sub={`Currently: ${theme === 'dark' ? 'Dark' : 'Light'} mode`} onClick={() => setSection('appearance')} />
                            <SettingRow icon={Bell} label="Notification Preferences" sub="Control what alerts you receive" onClick={() => setSection('notifications')} />
                            <SettingRow icon={Shield} label="Security & Privacy" sub="Sessions and access logs" onClick={() => setSection('security')} />

                            <div style={{ borderTop: '1px solid var(--border-card)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                                <SettingRow icon={LogOut} label="Sign Out" danger onClick={onSignOut} />
                            </div>
                        </div>
                    )}

                    {/* ---- PROFILE ---- */}
                    {section === 'profile' && (
                        <div>
                            <BackBtn label="Back to Settings" />
                            <h3 style={{ marginBottom: '1.5rem' }}>Personal Details</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Full Name</label>
                                    <input className="premium-input" value={editProfile.name} onChange={e => setEditProfile(p => ({ ...p, name: e.target.value }))} placeholder="Your name" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Email Address</label>
                                    <input className="premium-input" type="email" value={editProfile.email} onChange={e => setEditProfile(p => ({ ...p, email: e.target.value }))} placeholder="your@email.edu" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Role</label>
                                    <input className="premium-input" value={profile.role} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                                </div>
                                <button className="btn-primary" onClick={saveProfile} style={{ justifyContent: 'center' }}>
                                    <Save size={16} /> {savedProfile ? '✓ Saved!' : 'Save Changes'}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ---- PASSWORD ---- */}
                    {section === 'password' && (
                        <div>
                            <BackBtn label="Back to Settings" />
                            <h3 style={{ marginBottom: '1.5rem' }}>Change Password</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {['current', 'newPw', 'confirm'].map((field, i) => (
                                    <div key={field}>
                                        <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                                            {['Current Password', 'New Password', 'Confirm New Password'][i]}
                                        </label>
                                        <div style={{ position: 'relative' }}>
                                            <input className="premium-input" type={showPw ? 'text' : 'password'} value={pwForm[field]} onChange={e => setPwForm(p => ({ ...p, [field]: e.target.value }))} placeholder="••••••••" style={{ paddingRight: '3rem' }} />
                                            {i === 1 && <button onClick={() => setShowPw(s => !s)} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                                                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>}
                                        </div>
                                    </div>
                                ))}
                                {pwMsg && <div style={{ padding: '0.75rem 1rem', borderRadius: '10px', fontSize: '0.85rem', background: pwMsg.startsWith('✅') ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: pwMsg.startsWith('✅') ? 'var(--accent-success)' : 'var(--accent-danger)', border: `1px solid ${pwMsg.startsWith('✅') ? 'var(--accent-success)' : 'var(--accent-danger)'}` }}>{pwMsg}</div>}
                                <button className="btn-primary" onClick={savePassword} style={{ justifyContent: 'center' }}><Lock size={16} /> Update Password</button>
                            </div>
                        </div>
                    )}

                    {/* ---- APPEARANCE ---- */}
                    {section === 'appearance' && (
                        <div>
                            <BackBtn label="Back to Settings" />
                            <h3 style={{ marginBottom: '1.5rem' }}>Appearance</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {['dark', 'light'].map(t => (
                                    <button key={t} onClick={() => onThemeChange(t)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.1rem 1.25rem', background: theme === t ? 'rgba(99,102,241,0.12)' : 'var(--bg-card)', border: `2px solid ${theme === t ? 'var(--accent-primary)' : 'var(--border-card)'}`, borderRadius: '14px', cursor: 'pointer', transition: 'all 0.2s', width: '100%', textAlign: 'left', color: 'var(--text-primary)' }}>
                                        <div style={{ width: 40, height: 40, borderRadius: '10px', background: t === 'dark' ? '#0a0a0c' : '#f0f2f7', border: '1px solid var(--border-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {t === 'dark' ? <Moon size={20} color="#6366f1" /> : <Sun size={20} color="#f59e0b" />}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t === 'dark' ? 'Dark Mode' : 'Light Mode'}</div>
                                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{t === 'dark' ? 'Easy on the eyes, ideal for night use' : 'Clean and bright interface'}</div>
                                        </div>
                                        {theme === t && <div style={{ marginLeft: 'auto', width: 20, height: 20, borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#fff', fontSize: '0.65rem', fontWeight: 900 }}>✓</span></div>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ---- NOTIFICATIONS ---- */}
                    {section === 'notifications' && (
                        <div>
                            <BackBtn label="Back to Settings" />
                            <h3 style={{ marginBottom: '1.5rem' }}>Notification Preferences</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { key: 'examAlerts', label: 'Exam Schedule Alerts', sub: 'Upcoming exam reminders & announcements' },
                                    { key: 'resultAlerts', label: 'Result Announcements', sub: 'Notified when results are published' },
                                    { key: 'deadlineAlerts', label: 'Marks Submission Deadlines', sub: 'Faculty deadline reminders' },
                                    { key: 'systemAlerts', label: 'System Maintenance', sub: 'Downtime notices and updates' },
                                ].map(({ key, label, sub }) => (
                                    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px' }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{label}</div>
                                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.15rem' }}>{sub}</div>
                                        </div>
                                        <button className={`toggle-switch ${notifPrefs[key] ? 'on' : ''}`} onClick={() => setNotifPrefs(p => ({ ...p, [key]: !p[key] }))} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ---- SECURITY ---- */}
                    {section === 'security' && (
                        <div>
                            <BackBtn label="Back to Settings" />
                            <h3 style={{ marginBottom: '1.5rem' }}>Security & Privacy</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ padding: '1.25rem', background: 'rgba(16,185,129,0.08)', border: '1px solid var(--accent-success)', borderRadius: '14px' }}>
                                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <Shield size={18} color="var(--accent-success)" />
                                        <span style={{ fontWeight: 700, color: 'var(--accent-success)', fontSize: '0.9rem' }}>Account Secure</span>
                                    </div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>Last login: Today at 10:31 AM from Windows · Chrome</div>
                                </div>
                                {[
                                    { label: 'Active Sessions', val: '1 device' },
                                    { label: 'Two-Factor Auth', val: 'Disabled' },
                                    { label: 'Login History', val: 'View last 30 days' },
                                    { label: 'Data Export', val: 'Download your data' },
                                ].map(({ label, val }) => (
                                    <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.9rem 1rem', background: 'var(--bg-card)', border: '1px solid var(--border-card)', borderRadius: '12px' }}>
                                        <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{label}</span>
                                        <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 600 }}>{val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </>
    );
}
