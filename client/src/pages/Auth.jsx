import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Eye, EyeOff, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ImmersiveScene from '../components/ImmersiveScene';

export default function Auth({ mode = 'login' }) {
  const { login, register } = useAuth(); const [params] = useSearchParams(); const admin = params.get('role') === 'admin'; const [form, setForm] = useState({ name: '', email: '', password: '' }); const [show, setShow] = useState(false); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const nav = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setError(''); setBusy(true); try { const user = mode === 'register' ? await register(form) : await login({ ...form, role: admin ? 'admin' : 'student' }); nav(user.role === 'admin' ? '/admin' : '/dashboard'); } catch (err) { setError(err.response?.data?.message || 'Something went wrong. Please try again.'); } finally { setBusy(false); } };
  return (
    <div className="auth-page page-shell"><div className="auth-showcase"><div className="auth-showcase-copy"><span className="eyebrow"><Sparkles size={14} /> YOUR CORNER OF THE ART WORLD</span><h2>{mode === 'register' ? <>Every artist<br /><em>starts somewhere.</em></> : <>Come on in.<br /><em>There's more to see.</em></>}</h2><p>{mode === 'register' ? 'Create your profile, share your work and find your people.' : 'Your saved pieces, new discoveries and creative studio are right where you left them.'}</p></div><ImmersiveScene mood="auth" className="auth-scene" /><div className="auth-showcase-foot"><span>ARTTRAIL / MEMBER VIEW</span><span>MADE FOR CREATIVE MINDS ✳</span></div></div>
      <div className="auth-form-wrap"><span className="eyebrow">{admin ? 'CURATOR ACCESS' : mode === 'register' ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</span><h1>{mode === 'register' ? 'Make yourself at home.' : admin ? 'Curator, good to see you.' : 'Pick up where you left off.'}</h1><p>{mode === 'register' ? 'Set up your account and make a little room for your ideas.' : 'Sign in to your ArtTrail space.'}</p>
        <form onSubmit={submit} className="auth-form">{mode === 'register' && <label>Your name<input name="name" value={form.name} onChange={change} required autoComplete="name" placeholder="e.g. Aanya Sharma" /></label>}<label>Email address<input name="email" type="email" value={form.email} onChange={change} required autoComplete="email" placeholder="you@example.com" /></label><label>Password<div className="password-field"><input name="password" type={show ? 'text' : 'password'} value={form.password} onChange={change} minLength={8} required autoComplete={mode === 'register' ? 'new-password' : 'current-password'} placeholder="At least 8 characters" /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-primary submit-btn" disabled={busy}>{busy ? 'One moment…' : mode === 'register' ? 'Create my account' : 'Sign in to ArtTrail'} <ArrowUpRight size={16} /></button></form>
        <div className="auth-switch">{mode === 'register' ? <>Already have a space here? <Link to="/login">Sign in</Link></> : <>New around here? <Link to="/register">Create an account</Link></>}</div>{!admin && <Link className="admin-entry" to="/login?role=admin">Curator sign in <ArrowUpRight size={13} /></Link>}
      </div>
    </div>
  );
}
