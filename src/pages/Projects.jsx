import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiSearch, FiMoreVertical, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';
import ProjectForm from '../components/projects/ProjectForm';
import EmptyState from '../components/ui/EmptyState';
import { formatDate } from '../utils/helpers';

export default function Projects() {
  const { projects, tasks, users, currentUser, deleteProject } = useApp();
  const nav = useNavigate();
  const [formOpen, setFormOpen] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(null);

  const canCreate = currentUser?.role === 'admin';
  const filtered = projects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter==='all' || p.status===filter)
  );

  const handleDelete = (p) => {
    if (confirm(`Delete "${p.name}"? This will remove all tasks in this project.`)) deleteProject(p.id);
  };

  return (
    <div style={{ padding:24, maxWidth:1200, margin:'0 auto' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24, flexWrap:'wrap', gap:12 }}>
        <div>
          <h1 style={{ fontSize:24, fontWeight:700, marginBottom:4 }}>Projects</h1>
          <p style={{ color:'var(--text-secondary)', fontSize:14 }}>{projects.length} total projects</p>
        </div>
        {canCreate && <button className="btn-primary" onClick={()=>setFormOpen(true)} style={{ display:'flex', alignItems:'center', gap:6 }}><FiPlus size={15}/> New Project</button>}
      </div>

      {/* Filters */}
      <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ position:'relative', flex:'1', minWidth:200, maxWidth:320 }}>
          <FiSearch size={14} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'var(--text-muted)' }}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects..." style={{ width:'100%', padding:'8px 10px 8px 30px', fontSize:13 }}/>
        </div>
        {['all','active','completed'].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{ padding:'7px 16px', borderRadius:8, border:`1px solid ${filter===f?'var(--accent)':'var(--border)'}`, background:filter===f?'var(--accent-soft)':'transparent', color:filter===f?'var(--accent)':'var(--text-secondary)', cursor:'pointer', fontSize:13, fontWeight:500, textTransform:'capitalize' }}>{f}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📁" title="No projects found" desc={search?'Try a different search term':'Create your first project to get started'} action={canCreate && <button className="btn-primary" onClick={()=>setFormOpen(true)}><FiPlus size={14}/> New Project</button>}/>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:16 }}>
          {filtered.map(p => {
            const ptasks = tasks.filter(t=>t.projectId===p.id);
            const done = ptasks.filter(t=>t.status==='completed').length;
            const pct = ptasks.length>0?Math.round(done/ptasks.length*100):0;
            const members = users.filter(u=>p.memberIds?.includes(u.id));
            const isOwner = p.ownerId === currentUser?.id || currentUser?.role === 'admin';
            return (
              <div key={p.id} style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, overflow:'hidden', cursor:'pointer', transition:'transform 0.15s, box-shadow 0.15s', position:'relative' }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.3)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}>
                {/* Color strip */}
                <div style={{ height:4, background:p.color }}/>
                <div style={{ padding:20 }} onClick={()=>nav('/projects/'+p.id)}>
                  <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:28 }}>{p.icon}</span>
                      <div>
                        <h3 style={{ fontSize:15, fontWeight:700, marginBottom:2 }}>{p.name}</h3>
                        <span style={{ fontSize:11, color:'var(--text-muted)', background:'var(--bg-tertiary)', padding:'1px 7px', borderRadius:4 }}>{p.category}</span>
                      </div>
                    </div>
                    {isOwner && (
                      <div style={{ position:'relative' }} onClick={e=>e.stopPropagation()}>
                        <button onClick={()=>setMenuOpen(menuOpen===p.id?null:p.id)} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', padding:6, borderRadius:6, display:'flex' }}><FiMoreVertical size={16}/></button>
                        {menuOpen===p.id && (
                          <div className="dropdown" style={{ position:'absolute', right:0, top:'calc(100% + 4px)' }}>
                            <div className="dropdown-item" onClick={()=>{ setEditProject(p); setMenuOpen(null); }}><FiEdit2 size={13}/> Edit</div>
                            <div className="dropdown-item" onClick={()=>{ handleDelete(p); setMenuOpen(null); }} style={{ color:'var(--danger)' }}><FiTrash2 size={13}/> Delete</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {p.description && <p style={{ fontSize:13, color:'var(--text-secondary)', marginBottom:14, lineHeight:1.5, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical' }}>{p.description}</p>}
                  <div className="progress-bar" style={{ marginBottom:8 }}>
                    <div className="progress-fill" style={{ width:`${pct}%`, background:p.color }}/>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
                    <span style={{ fontSize:12, color:'var(--text-muted)' }}>{pct}% · {done}/{ptasks.length} tasks</span>
                    <span style={{ fontSize:11, color:p.status==='completed'?'var(--success)':'var(--info)', background:p.status==='completed'?'rgba(52,211,153,0.1)':'rgba(96,165,250,0.1)', padding:'2px 8px', borderRadius:99, fontWeight:600 }}>{p.status}</span>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <div style={{ display:'flex' }}>
                      {members.slice(0,4).map((u,i)=><Avatar key={u.id} user={u} size={26} style={{ marginLeft:i>0?-8:0, border:'2px solid var(--bg-card)' }}/>)}
                      {members.length>4 && <div style={{ width:26, height:26, borderRadius:'50%', background:'var(--bg-tertiary)', fontSize:10, display:'flex', alignItems:'center', justifyContent:'center', marginLeft:-8, border:'2px solid var(--bg-card)', color:'var(--text-muted)' }}>+{members.length-4}</div>}
                    </div>
                    {p.dueDate && <span style={{ fontSize:11, color:'var(--text-muted)' }}>Due {formatDate(p.dueDate)}</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <ProjectForm open={formOpen} onClose={()=>setFormOpen(false)}/>
      {editProject && <ProjectForm open={!!editProject} onClose={()=>setEditProject(null)} project={editProject}/>}
    </div>
  );
}