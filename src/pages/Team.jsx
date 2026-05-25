import React, { useState } from 'react';
import { FiMail, FiBriefcase, FiSearch, FiUserPlus } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';
import { formatDate } from '../utils/helpers';

export default function Team() {
  const { users, tasks, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
  const selectedUser = users.find(u=>u.id===selected);
  const selectedTasks = selectedUser ? tasks.filter(t=>t.assigneeId===selectedUser.id) : [];

  return (
    <div style={{ padding:24, maxWidth:1100, margin:'0 auto' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24, flexWrap:'wrap', gap:12 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:700, marginBottom:4 }}>Team</h1>
          <p style={{ color:'var(--text-secondary)', fontSize:14 }}>{users.length} members</p>
        </div>
      </div>

      <div style={{ position:'relative', marginBottom:20, maxWidth:320 }}>
        <FiSearch size={14} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search members..." style={{ width:'100%', padding:'8px 10px 8px 30px', fontSize:13 }}/>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:16 }}>
        {filtered.map(u => {
          const userTasks = tasks.filter(t=>t.assigneeId===u.id);
          const done = userTasks.filter(t=>t.status==='completed').length;
          const inProg = userTasks.filter(t=>t.status==='inprogress').length;
          const pct = userTasks.length>0?Math.round(done/userTasks.length*100):0;
          return (
            <div key={u.id} onClick={()=>setSelected(u.id===selected?null:u.id)} style={{ background:'var(--bg-card)', border:`1px solid ${selected===u.id?'var(--accent)':'var(--border)'}`, borderRadius:14, padding:20, cursor:'pointer', transition:'all 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.borderColor=selected===u.id?'var(--accent)':'var(--border-light)'}
              onMouseLeave={e=>e.currentTarget.style.borderColor=selected===u.id?'var(--accent)':'var(--border)'}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:14, marginBottom:16 }}>
                <Avatar user={u} size={48}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:2 }}>
                    <h3 style={{ fontSize:15, fontWeight:700 }}>{u.name}</h3>
                    {u.id===currentUser?.id && <span style={{ fontSize:10, background:'var(--accent-soft)', color:'var(--accent)', padding:'1px 6px', borderRadius:4, fontWeight:600 }}>You</span>}
                  </div>
                  <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:3 }}>{u.title||u.role}</p>
                  <span style={{ fontSize:11, color:u.role==='admin'?'var(--warning)':'var(--info)', background:u.role==='admin'?'rgba(251,191,36,0.1)':'rgba(96,165,250,0.1)', padding:'1px 7px', borderRadius:4, fontWeight:600, textTransform:'capitalize' }}>{u.role}</span>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:10 }}>
                <FiMail size={12} style={{ color:'var(--text-muted)' }}/>
                <span style={{ fontSize:12, color:'var(--text-muted)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{u.email}</span>
              </div>
              {u.department && (
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:14 }}>
                  <FiBriefcase size={12} style={{ color:'var(--text-muted)' }}/>
                  <span style={{ fontSize:12, color:'var(--text-muted)' }}>{u.department}</span>
                </div>
              )}
              <div style={{ display:'flex', gap:12, marginBottom:12 }}>
                {[['Total',userTasks.length,'var(--text-primary)'],['Done',done,'var(--success)'],['Active',inProg,'var(--info)']].map(([l,v,c])=>(
                  <div key={l} style={{ flex:1, textAlign:'center', background:'var(--bg-tertiary)', borderRadius:8, padding:'8px 4px' }}>
                    <div style={{ fontSize:18, fontWeight:700, color:c, fontFamily:'Space Grotesk,sans-serif' }}>{v}</div>
                    <div style={{ fontSize:11, color:'var(--text-muted)' }}>{l}</div>
                  </div>
                ))}
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width:`${pct}%`, background:u.color||'var(--accent)' }}/>
              </div>
              <p style={{ fontSize:11, color:'var(--text-muted)', marginTop:5 }}>{pct}% completion rate · Joined {formatDate(u.joinedAt)}</p>
            </div>
          );
        })}
      </div>

      {/* Task detail for selected user */}
      {selectedUser && selectedTasks.length > 0 && (
        <div style={{ marginTop:24, background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
          <h3 style={{ fontSize:16, fontWeight:700, marginBottom:16 }}>{selectedUser.name}'s Tasks ({selectedTasks.length})</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:10 }}>
            {selectedTasks.map(t=>(
              <div key={t.id} style={{ background:'var(--bg-tertiary)', borderRadius:10, padding:12, borderLeft:`3px solid ${t.priority==='high'?'var(--danger)':t.priority==='medium'?'var(--warning)':'var(--success)'}` }}>
                <p style={{ fontSize:13, fontWeight:600, marginBottom:6, textDecoration:t.status==='completed'?'line-through':'none', color:t.status==='completed'?'var(--text-muted)':'var(--text-primary)' }}>{t.title}</p>
                <div style={{ display:'flex', gap:8 }}>
                  <span style={{ fontSize:11, color:t.status==='completed'?'var(--success)':t.status==='inprogress'?'var(--info)':'var(--text-muted)' }}>{t.status==='inprogress'?'In Progress':t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span>
                  {t.dueDate && <span style={{ fontSize:11, color:'var(--text-muted)' }}>· {formatDate(t.dueDate)}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}