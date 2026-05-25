import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiZap } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { generateId } from '../utils/helpers';

const COLORS = ['#7c6ff7','#34d399','#60a5fa','#fb923c','#f87171','#a78bfa','#fbbf24'];

export default function Signup() {
  const { users, addUser, login } = useApp();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'developer' });
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); setErr(''); setLoading(true);
    setTimeout(() => {
      if (users.find(u => u.email === form.email)) { setErr('Email already in use.'); setLoading(false); return; }
      if (form.password.length < 6) { setErr('Password must be at least 6 characters.'); setLoading(false); return; }
      const color = COLORS[Math.floor(Math.random()*COLORS.length)];
      const user = addUser({ ...form, color, avatar: null, department: form.role === 'admin' ? 'Management' : 'Engineering', title: form.role === 'admin' ? 'Manager' : 'Developer' });
      login(user); nav('/dashboard');
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-primary)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ position:'fixed', inset:0, backgroundImage:'radial-gradient(circle at 70% 20%, rgba(124,111,247,0.08) 0%, transparent 50%)', pointerEvents:'none' }} />
      <div style={{ width:'100%', maxWidth:420 }} className="fade-in">
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:8 }}>
            <div style={{ width:42, height:42, background:'var(--accent)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <FiZap size={22} color="white" />
            </div>
            <span style={{ fontSize:26, fontWeight:700 }}>TaskFlow</span>
          </div>
          <p style={{ color:'var(--text-muted)', fontSize:14 }}>Start managing projects today</p>
        </div>
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:16, padding:32 }}>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Create account</h2>
          <p style={{ color:'var(--text-secondary)', fontSize:14, marginBottom:28 }}>Join your team on TaskFlow</p>
          {err && <div style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:8, padding:'10px 14px', marginBottom:20, color:'var(--danger)', fontSize:13 }}>{err}</div>}
          <form onSubmit={handleSubmit}>
            {[
              { label:'Full Name', key:'name', type:'text', icon:<FiUser size={15}/>, placeholder:'John Doe' },
              { label:'Email', key:'email', type:'email', icon:<FiMail size={15}/>, placeholder:'you@company.com' },
            ].map(f => (
              <div key={f.key} style={{ marginBottom:16 }}>
                <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>{f.label}</label>
                <div style={{ position:'relative' }}>
                  <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}>{f.icon}</span>
                  <input type={f.type} value={form[f.key]} onChange={e=>setForm(p=>({...p,[f.key]:e.target.value}))} placeholder={f.placeholder} required style={{ width:'100%', padding:'10px 12px 10px 36px', fontSize:14 }} />
                </div>
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Role</label>
              <select value={form.role} onChange={e=>setForm(p=>({...p,role:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
                <option value="developer">Developer / User</option>
                <option value="admin">Admin / Client</option>
              </select>
            </div>
            <div style={{ marginBottom:24 }}>
              <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Password</label>
              <div style={{ position:'relative' }}>
                <FiLock size={15} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
                <input type={showPw?'text':'password'} value={form.password} onChange={e=>setForm(p=>({...p,password:e.target.value}))} placeholder="Min 6 characters" required style={{ width:'100%', padding:'10px 40px 10px 36px', fontSize:14 }} />
                <button type="button" onClick={()=>setShowPw(!showPw)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }}>
                  {showPw ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ width:'100%', padding:'12px', fontSize:15, fontWeight:600 }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>
        <p style={{ textAlign:'center', marginTop:20, color:'var(--text-secondary)', fontSize:14 }}>
          Already have an account? <Link to="/login" style={{ color:'var(--accent)', textDecoration:'none', fontWeight:600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}