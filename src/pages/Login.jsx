import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiZap } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { users, login } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); setErr(''); setLoading(true);
    setTimeout(() => {
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (user) { login(user); nav('/dashboard'); }
      else setErr('Invalid credentials. Try admin@taskflow.io / admin123');
      setLoading(false);
    }, 600);
  };

  const quickLogin = (email) => {
    const user = users.find(u => u.email === email);
    if (user) { login(user); nav('/dashboard'); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ position:'fixed', inset:0, backgroundImage:'radial-gradient(circle at 25% 25%, rgba(124,111,247,0.08) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(52,211,153,0.05) 0%, transparent 50%)', pointerEvents:'none' }} />
      <div style={{ width:'100%', maxWidth:420 }} className="fade-in">
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:8 }}>
            <div style={{ width:42, height:42, background:'var(--accent)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <FiZap size={22} color="white" />
            </div>
            <span style={{ fontSize:26, fontWeight:700 }}>TaskFlow</span>
          </div>
          <p style={{ color:'var(--text-muted)', fontSize:14 }}>Project management, reimagined</p>
        </div>
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:16, padding:32 }}>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Welcome back</h2>
          <p style={{ color:'var(--text-secondary)', fontSize:14, marginBottom:28 }}>Sign in to your workspace</p>
          {err && <div style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:8, padding:'10px 14px', marginBottom:20, color:'var(--danger)', fontSize:13 }}>{err}</div>}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom:16 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Email</label>
              <div style={{ position:'relative' }}>
                <FiMail size={15} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} placeholder="you@taskflow.io" required style={{ width:'100%', padding:'10px 12px 10px 36px', fontSize:14 }} />
              </div>
            </div>
            <div style={{ marginBottom:24 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Password</label>
              <div style={{ position:'relative' }}>
                <FiLock size={15} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type={showPw?'text':'password'} value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" required style={{ width:'100%', padding:'10px 40px 10px 36px', fontSize:14 }} />
                <button type="button" onClick={()=>setShowPw(!showPw)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }}>
                  {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ width:'100%', padding:'12px', fontSize:15, fontWeight:600 }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <div style={{ marginTop:24, paddingTop:20, borderTop:'1px solid var(--border)' }}>
            <p style={{ fontSize:11, color:'var(--text-muted)', marginBottom:10, textAlign:'center', letterSpacing:'0.05em' }}>QUICK DEMO ACCESS</p>
            <div style={{ display:'flex', gap:8 }}>
              <button onClick={()=>quickLogin('admin@taskflow.io')} className="btn-ghost" style={{ flex:1, fontSize:12, padding:'8px 4px' }}>👑 Admin</button>
              <button onClick={()=>quickLogin('dev@taskflow.io')} className="btn-ghost" style={{ flex:1, fontSize:12, padding:'8px 4px' }}>💻 Dev</button>
              <button onClick={()=>quickLogin('casey@taskflow.io')} className="btn-ghost" style={{ flex:1, fontSize:12, padding:'8px 4px' }}>🎨 Design</button>
            </div>
          </div>
        </div>
        <p style={{ textAlign:'center', marginTop:20, color:'var(--text-secondary)', fontSize:14 }}>
          New here? <Link to="/signup" style={{ color:'var(--accent)', textDecoration:'none', fontWeight:600 }}>Create account</Link>
        </p>
      </div>
    </div>
  );
}