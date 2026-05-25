import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Modal from '../ui/Modal';

const ICONS = ['🎨','📱','🔌','📣','🚀','💡','📊','🛠️','🌐','🔒','📦','⚡'];
const COLORS = ['#7c6ff7','#34d399','#60a5fa','#fb923c','#f87171','#a78bfa','#fbbf24','#ec4899'];

export default function ProjectForm({ open, onClose, project=null }) {
  const { users, currentUser, addProject, updateProject, addGroup } = useApp();
  const isEdit = !!project;
  const [form, setForm] = useState({
    name: project?.name||'', description: project?.description||'',
    color: project?.color||COLORS[0], icon: project?.icon||ICONS[0],
    status: project?.status||'active', dueDate: project?.dueDate||'',
    memberIds: project?.memberIds||[currentUser?.id].filter(Boolean),
    category: project?.category||'General',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) { updateProject({ ...project, ...form }); }
    else {
      const proj = addProject({ ...form, ownerId: currentUser?.id });
      ['Backlog','In Progress','Done'].forEach((name, i) => addGroup({ projectId:proj.id, name, color:COLORS[i], order:i }));
    }
    onClose();
  };

  const toggleMember = (uid) => setForm(p => ({ ...p, memberIds: p.memberIds.includes(uid) ? p.memberIds.filter(id=>id!==uid) : [...p.memberIds, uid] }));

  return (
    <Modal open={open} onClose={onClose} title={isEdit?'Edit Project':'New Project'} width={520}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom:16 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Project Name *</label>
          <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="e.g. Website Redesign" required style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
        </div>
        <div style={{ marginBottom:16 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Description</label>
          <textarea value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} placeholder="What is this project about?" rows={2} style={{ width:'100%', padding:'10px 12px', fontSize:14, resize:'vertical' }}/>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:16 }}>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Icon</label>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {ICONS.map(ic => <button key={ic} type="button" onClick={()=>setForm(p=>({...p,icon:ic}))} style={{ width:36, height:36, background:form.icon===ic?'var(--accent-soft)':'var(--bg-tertiary)', border:`1px solid ${form.icon===ic?'var(--accent)':'var(--border)'}`, borderRadius:8, cursor:'pointer', fontSize:18 }}>{ic}</button>)}
            </div>
          </div>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Color</label>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {COLORS.map(c => <button key={c} type="button" onClick={()=>setForm(p=>({...p,color:c}))} style={{ width:28, height:28, background:c, border:`2px solid ${form.color===c?'white':'transparent'}`, borderRadius:'50%', cursor:'pointer', outline:form.color===c?'2px solid '+c:'none', outlineOffset:2 }}/>)}
            </div>
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:16 }}>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Due Date</label>
            <input type="date" value={form.dueDate} onChange={e=>setForm(p=>({...p,dueDate:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
          </div>
          <div>
            <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>Category</label>
            <select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
              {['General','Development','Design','Marketing','Operations','Research'].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginBottom:20 }}>
          <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:8, color:'var(--text-secondary)' }}>Team Members</label>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {users.map(u => (
              <button key={u.id} type="button" onClick={()=>toggleMember(u.id)} style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 10px', borderRadius:20, border:`1px solid ${form.memberIds.includes(u.id)?'var(--accent)':'var(--border)'}`, background:form.memberIds.includes(u.id)?'var(--accent-soft)':'var(--bg-tertiary)', cursor:'pointer', fontSize:12, color:form.memberIds.includes(u.id)?'var(--accent)':'var(--text-secondary)' }}>
                <span style={{ width:18, height:18, borderRadius:'50%', background:u.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, color:'white', fontWeight:700 }}>{u.name[0]}</span>
                {u.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', gap:10, justifyContent:'flex-end' }}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">{isEdit?'Save Changes':'Create Project'}</button>
        </div>
      </form>
    </Modal>
  );
}