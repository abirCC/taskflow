import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Modal from '../ui/Modal';
import Avatar from '../ui/Avatar';

export default function TaskForm({ open, onClose, projectId, groupId, task=null }) {
  const { users, projects, groups, currentUser, addTask, updateTask } = useApp();
  const isEdit = !!task;
  const [form, setForm] = useState({
    title: task?.title||'',
    description: task?.description||'',
    assigneeId: task?.assigneeId||'',
    priority: task?.priority||'medium',
    status: task?.status||'pending',
    dueDate: task?.dueDate||'',
    tags: task?.tags?.join(', ')||'',
    estimatedHours: task?.estimatedHours||'',
    projectId: task?.projectId||projectId||'',
    groupId: task?.groupId||groupId||'',
  });

  const project = projects.find(p => p.id === form.projectId);
  const memberIds = project?.memberIds || [];
  const members = users.filter(u => memberIds.includes(u.id));
  const projectGroups = groups.filter(g => g.projectId === form.projectId);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, tags: form.tags ? form.tags.split(',').map(t=>t.trim()).filter(Boolean) : [], estimatedHours: Number(form.estimatedHours)||0, createdBy: currentUser?.id };
    if (isEdit) updateTask({ ...task, ...data });
    else addTask(data);
    onClose();
  };

  const F = ({ label, children }) => (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:'block', fontSize:13, fontWeight:500, marginBottom:6, color:'var(--text-secondary)' }}>{label}</label>
      {children}
    </div>
  );

  return (
    <Modal open={open} onClose={onClose} title={isEdit?'Edit Task':'New Task'} width={560}>
      <form onSubmit={handleSubmit}>
        <F label="Title *">
          <input value={form.title} onChange={e=>setForm(p=>({...p,title:e.target.value}))} placeholder="Task title..." required style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
        </F>
        <F label="Description">
          <textarea value={form.description} onChange={e=>setForm(p=>({...p,description:e.target.value}))} placeholder="Add more details..." rows={3} style={{ width:'100%', padding:'10px 12px', fontSize:14, resize:'vertical' }}/>
        </F>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
          <F label="Project">
            <select value={form.projectId} onChange={e=>setForm(p=>({...p,projectId:e.target.value,groupId:''}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }} required>
              <option value="">Select project</option>
              {projects.map(p=><option key={p.id} value={p.id}>{p.icon} {p.name}</option>)}
            </select>
          </F>
          <F label="Group / Section">
            <select value={form.groupId} onChange={e=>setForm(p=>({...p,groupId:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
              <option value="">Select group</option>
              {projectGroups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
          </F>
          <F label="Assignee">
            <select value={form.assigneeId} onChange={e=>setForm(p=>({...p,assigneeId:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
              <option value="">Unassigned</option>
              {members.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </F>
          <F label="Priority">
            <select value={form.priority} onChange={e=>setForm(p=>({...p,priority:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </F>
          <F label="Status">
            <select value={form.status} onChange={e=>setForm(p=>({...p,status:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}>
              <option value="pending">Pending</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </F>
          <F label="Due Date">
            <input type="date" value={form.dueDate} onChange={e=>setForm(p=>({...p,dueDate:e.target.value}))} style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
          </F>
          <F label="Est. Hours">
            <input type="number" min="0" value={form.estimatedHours} onChange={e=>setForm(p=>({...p,estimatedHours:e.target.value}))} placeholder="0" style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
          </F>
          <F label="Tags (comma separated)">
            <input value={form.tags} onChange={e=>setForm(p=>({...p,tags:e.target.value}))} placeholder="frontend, api, ux" style={{ width:'100%', padding:'10px 12px', fontSize:14 }}/>
          </F>
        </div>
        <div style={{ display:'flex', gap:10, justifyContent:'flex-end', marginTop:8 }}>
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">{isEdit?'Save Changes':'Create Task'}</button>
        </div>
      </form>
    </Modal>
  );
}