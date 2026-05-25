import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';

export default function SearchBar() {
  const { tasks, projects } = useApp();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const nav = useNavigate();

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const results = q.length > 1 ? [
    ...tasks.filter(t => t.title.toLowerCase().includes(q.toLowerCase())).slice(0,4).map(t => ({ type:'task', label:t.title, sub:'Task', id:t.id, projectId:t.projectId })),
    ...projects.filter(p => p.name.toLowerCase().includes(q.toLowerCase())).slice(0,3).map(p => ({ type:'project', label:p.name, sub:'Project', id:p.id })),
  ] : [];

  const go = (r) => {
    setQ(''); setOpen(false);
    if (r.type === 'project') nav('/projects/'+r.id);
    else nav('/projects/'+r.projectId);
  };

  return (
    <div ref={ref} style={{ position:'relative', flex:1, maxWidth:400 }}>
      <div style={{ position:'relative' }}>
        <FiSearch size={15} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }} />
        <input value={q} onChange={e=>{ setQ(e.target.value); setOpen(true); }} onFocus={()=>setOpen(true)}
          placeholder="Search tasks, projects..." style={{ width:'100%', padding:'8px 32px 8px 36px', fontSize:13, background:'var(--bg-tertiary)' }} />
        {q && <button onClick={()=>{ setQ(''); setOpen(false); }} style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }}><FiX size={14}/></button>}
      </div>
      {open && results.length > 0 && (
        <div className="dropdown" style={{ position:'absolute', top:'calc(100% + 6px)', left:0, right:0, minWidth:'unset' }}>
          {results.map((r,i) => (
            <div key={i} className="dropdown-item" onClick={()=>go(r)}>
              <span style={{ fontSize:11, color:'var(--accent)', background:'var(--accent-soft)', padding:'1px 6px', borderRadius:4, flexShrink:0 }}>{r.sub}</span>
              <span style={{ fontSize:13, color:'var(--text-primary)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{r.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}