import React, { useState } from 'react';
import { FiUser, FiLock, FiSave, FiEye, FiEyeOff } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';

const COLORS = ['#7c6ff7','#34d399','#60a5fa','#fb923c','#f87171','#a78bfa','#fbbf24','#ec4899'];

export default function Settings() {
  const { currentUser, updateUser, users } = useApp();
  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({ name:currentUser?.name||'', email:currentUser?.email||'', title:currentUser?.title||'', department:currentUser?.department||'', color:currentUser?.color||COLORS[0] });
  const [pw, setPw] = useState({ current:'', new:'', confirm:'' });
  const [showPw, setShowPw] = useState(false);
  const [saved, setSaved] = useState('');
  const [err, setErr] = useState('');

  const saveProfile = (e) => {
    e.preventDefault(); setErr(''); setSaved('');
    if (users.find(u=>u.email===profile.email&&u.id!==currentUser?.id)) { setErr('Email already in use by another account'); return; }
    updateUser({ ...currentUser, ...profile });
    setSaved('Profile updated!');
    setTimeout(()=>setSaved(''),3000);
  };

  const savePw = (e) => {
    e.preventDefault(); setErr(''); setSaved('');
    if (pw.current !== currentUser?.password) { setErr('Current password is incorrect'); return; }
    if (pw.new.length < 6) { setErr('New password must be at least 6 characters'); return; }
    if (pw.new !== pw.confirm) { setErr('Passwords do not match'); return; }
    updateUser({ ...currentUser, password: pw.new });
    setSaved('Password updated!');
    setPw({ current:'', new:'', confirm:'' });
    setTimeout(()=>setSaved(''),3000);
  };

  return (
    <div style={{ padding:24, maxWidth:680, margin:'0 auto' }}>
      <h1 style={{ fontSize:24, fontWeight:700, marginBottom:6 }}>Settings</h1>
      <p style={{ color:'var(--text-secondary)', fontSize:14, marginBottom:28 }}>Manage your account and preferences</p>

      {/* Tabs */}
      <div style={{ display:'flex', gap:4, marginBottom:24, borderBottom:'1px solid var(--border)', paddingBottom:0 }}>
        {[['profile','Profile'],['security','Security']].map(([v,l])=>(
          <button key={v} onClick={()=>{ setTab(v); setErr(''); setSaved(''); }} style={{ padding:'10px 16px', background:'none', border:'none', borderBottom:`2px solid ${tab===v?'var(--accent)':'transparent'}`, color:tab===v?'var(--accent)':'var(--text-secondary)', cursor:'pointer', fontSize:14, fontWeight:500, marginBottom:-1 }}>{l}</button>
        ))}
      </div>

      {saved && <div style={{ background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.3)', borderRadius:8, padding:'10px 14px', marginBottom:20, color:'var(--success)', fontSize:13 }}>✓ {saved}</div>}
      {err && <div style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:8, padding:'10px 14px', marginBottom:20, color:'var(--danger)', fontSize:13 }}>{err}</div>}

      {tab === 'profile' && (
        <div>
          {/* Avatar preview */}
          <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:28, padding:20, background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14 }}>
            <Avatar user={{ ...currentUser, color:profile.color }} size={60}/>
            <div>
              <p style={{ fontWeight:700, fontSize:17 }}>{profile.name||'Your Name'}</p>
              <p style={{ color:'var(--text-muted)', fontSize:13 }}>{profile.email}</p>
              <span style={{ fontSize:11, color:currentUser?.role==='admin'?'var(--warning)':'var(--info)', background:currentUser?.role==='admin'?'rgba(251,191,36,0.1)':'rgba(96,165,250,0.1)', padding:'2px 8px', borderRadius:4, fontWeight:600, textTransform:'capitalize' }}>{currentUser?.role}</span>
            </div>
          </div>

          <form onSubmit={saveProfile}>
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:24 }}>
              <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Personal Information</h2>
              {[
                { label:'Full Name', key:'name', type:'text', placeholder:'John Doe' },
                { label:'Email Address', key:'email', type:'email', placeholder:'you@company.com' },
                { label:'Job Title', key:'title', type:'text', placeholder:'Senior Developer' },
                { label:'Department', key:'department', type:'text', placeholder:'Engineering' },
              ].map(f=>(
                <div key={f.key} style={{ marginBottom:16 }}>
                  <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>{f.label}</label>
                  <input type={f.type} value={profile[f.key]} onChange={e=>setProfile(p=>({...p,[f.key]:e.target.value}))} placeholder={f.placeholder} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
                </div>
              ))}
              <div style={{ marginBottom:20 }}>
                <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:8, color:'var(--text-secondary)' }}>Avatar Color</label>
                <div style={{ display:'flex', gap:8 }}>
                  {COLORS.map(c=><button key={c} type="button" onClick={()=>setProfile(p=>({...p,color:c}))} style={{ width:32, height:32, background:c, borderRadius:'50%', border:`2px solid ${profile.color===c?'white':'transparent'}`, cursor:'pointer', outline:profile.color===c?'2px solid '+c:'none', outlineOffset:2 }}/>)}
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ display:'flex', alignItems:'center', gap:6 }}><FiSave size={15}/> Save Changes</button>
            </div>
          </form>
        </div>
      )}

      {tab === 'security' && (
        <form onSubmit={savePw}>
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:24 }}>
            <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Change Password</h2>
            {[
              { label:'Current Password', key:'current' },
              { label:'New Password', key:'new' },
              { label:'Confirm New Password', key:'confirm' },
            ].map(f=>(
              <div key={f.key} style={{ marginBottom:16 }}>
                <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>{f.label}</label>
                <div style={{ position:'relative' }}>
                  <FiLock size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
                  <input type={showPw?'text':'password'} value={pw[f.key]} onChange={e=>setPw(p=>({...p,[f.key]:e.target.value}))} placeholder="••••••••" required style={{ width:'100%', padding:'10px 40px 10px 36px', fontSize:14 }}/>
                  {f.key==='new' && <button type="button" onClick={()=>setShowPw(!showPw)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }}>{showPw?<FiEyeOff size={14}/>:<FiEye size={14}/>}</button>}
                </div>
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{ display:'flex', alignItems:'center', gap:6 }}><FiSave size={15}/> Update Password</button>
          </div>
        </form>
      )}

      {/* Danger zone (admin only) */}
      {currentUser?.role === 'admin' && (
        <div style={{ marginTop:24, background:'var(--bg-card)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:14, padding:24 }}>
          <h2 style={{ fontSize:16, fontWeight:700, marginBottom:6, color:'var(--danger)' }}>Reset Demo Data</h2>
          <p style={{ color:'var(--text-secondary)', fontSize:14, marginBottom:16 }}>Reset all workspace data back to the original demo state.</p>
          <button onClick={()=>{ if(confirm('Reset all data? This cannot be undone.')){ localStorage.removeItem('tf_seeded'); window.location.reload(); }}} style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', color:'var(--danger)', borderRadius:8, padding:'8px 16px', cursor:'pointer', fontSize:14, fontWeight:500 }}>Reset Demo Data</button>
        </div>
      )}
    </div>
  );
}