import React, { useState } from 'react';
import { FiX, FiEdit2, FiTrash2, FiPaperclip, FiSend, FiClock, FiCalendar, FiUser, FiFlag } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import Avatar from '../ui/Avatar';
import { PriorityBadge, StatusBadge, TagBadge } from '../ui/Badge';
import { formatDate, formatRelative, isOverdue } from '../../utils/helpers';
import TaskForm from './TaskForm';

export default function TaskDetail({ task, onClose }) {
  const { users, projects, groups, comments, currentUser, addComment, updateTask, deleteTask } = useApp();
  const [comment, setComment] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [attachment, setAttachment] = useState(null);

  if (!task) return null;

  const assignee = users.find(u => u.id === task.assigneeId);
  const creator = users.find(u => u.id === task.createdBy);
  const project = projects.find(p => p.id === task.projectId);
  const group = groups.find(g => g.id === task.groupId);
  const taskComments = comments.filter(c => c.taskId === task.id).sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
  const overdue = isOverdue(task.dueDate) && task.status !== 'completed';

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addComment({ taskId:task.id, userId:currentUser?.id, text:comment });
    setComment('');
  };

  const handleStatus = (status) => updateTask({ ...task, status });

  const handleDelete = () => {
    if (confirm('Delete this task?')) { deleteTask(task.id); onClose(); }
  };

  const handleAttachment = (e) => {
    const file = e.target.files[0];
    if (file) setAttachment({ name:file.name, size:(file.size/1024).toFixed(1)+'KB', type:file.type });
  };

  const progress = task.estimatedHours > 0 ? Math.min(100, Math.round((task.loggedHours||0)/task.estimatedHours*100)) : 0;

  return (
    <>
      <div className="slide-right" style={{ height:'100%', display:'flex', flexDirection:'column', background:'var(--bg-card)', borderLeft:'1px solid var(--border)' }}>
        {/* Header */}
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'flex-start', gap:12 }}>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
              {project && <span style={{ fontSize:11, color:'var(--text-muted)', background:'var(--bg-tertiary)', padding:'2px 8px', borderRadius:4 }}>{project.icon} {project.name}</span>}
              {group && <span style={{ fontSize:11, color:'var(--text-muted)' }}>/ {group.name}</span>}
            </div>
            <h3 style={{ fontSize:17, fontWeight:700, lineHeight:1.3 }}>{task.title}</h3>
          </div>
          <div style={{ display:'flex', gap:4, flexShrink:0 }}>
            <button onClick={()=>setEditOpen(true)} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', padding:6, borderRadius:6 }} title="Edit"><FiEdit2 size={15}/></button>
            <button onClick={handleDelete} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', padding:6, borderRadius:6 }} title="Delete"><FiTrash2 size={15}/></button>
            <button onClick={onClose} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', padding:6, borderRadius:6 }}><FiX size={18}/></button>
          </div>
        </div>

        <div style={{ flex:1, overflowY:'auto', padding:20 }}>
          {/* Status row */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:20 }}>
            {['pending','inprogress','completed'].map(s => (
              <button key={s} onClick={()=>handleStatus(s)} style={{ background:task.status===s?'var(--accent-soft)':'var(--bg-tertiary)', border:`1px solid ${task.status===s?'var(--accent)':'var(--border)'}`, color:task.status===s?'var(--accent)':'var(--text-secondary)', borderRadius:8, padding:'5px 12px', fontSize:12, fontWeight:600, cursor:'pointer', transition:'all 0.15s' }}>
                {s==='pending'?'Pending':s==='inprogress'?'In Progress':'Completed'}
              </button>
            ))}
          </div>

          {/* Meta grid */}
          <div style={{ background:'var(--bg-tertiary)', borderRadius:10, padding:16, marginBottom:20 }}>
            {[
              { icon:<FiUser size={14}/>, label:'Assignee', value: assignee ? <div style={{ display:'flex', alignItems:'center', gap:6 }}><Avatar user={assignee} size={22}/><span>{assignee.name}</span></div> : <span style={{ color:'var(--text-muted)' }}>Unassigned</span> },
              { icon:<FiFlag size={14}/>, label:'Priority', value:<PriorityBadge priority={task.priority}/> },
              { icon:<FiCalendar size={14}/>, label:'Due Date', value:<span style={{ color:overdue?'var(--danger)':'var(--text-primary)' }}>{task.dueDate ? formatDate(task.dueDate) : '—'}{overdue?' · Overdue':''}</span> },
              { icon:<FiClock size={14}/>, label:'Progress', value:<span>{task.loggedHours||0}h / {task.estimatedHours||0}h</span> },
            ].map((r,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:i<3?12:0 }}>
                <span style={{ color:'var(--text-muted)', width:16 }}>{r.icon}</span>
                <span style={{ color:'var(--text-muted)', fontSize:13, width:70, flexShrink:0 }}>{r.label}</span>
                <span style={{ fontSize:13 }}>{r.value}</span>
              </div>
            ))}
            {task.estimatedHours > 0 && (
              <div style={{ marginTop:12 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${progress}%`, background:progress>=100?'var(--success)':'var(--accent)' }}/>
                </div>
                <span style={{ fontSize:11, color:'var(--text-muted)', marginTop:4, display:'block' }}>{progress}% complete</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {task.tags?.length > 0 && (
            <div style={{ marginBottom:20 }}>
              <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:8, fontWeight:600 }}>TAGS</p>
              <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>{task.tags.map(t=><TagBadge key={t} tag={t}/>)}</div>
            </div>
          )}

          {/* Description */}
          {task.description && (
            <div style={{ marginBottom:20 }}>
              <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:8, fontWeight:600 }}>DESCRIPTION</p>
              <p style={{ fontSize:14, color:'var(--text-secondary)', lineHeight:1.6 }}>{task.description}</p>
            </div>
          )}

          {/* Attachment preview */}
          {attachment && (
            <div style={{ marginBottom:20, background:'var(--bg-tertiary)', borderRadius:8, padding:12, display:'flex', alignItems:'center', gap:10 }}>
              <FiPaperclip size={16} style={{ color:'var(--accent)' }}/>
              <div>
                <p style={{ fontSize:13, fontWeight:500 }}>{attachment.name}</p>
                <p style={{ fontSize:11, color:'var(--text-muted)' }}>{attachment.size} · {attachment.type||'file'}</p>
              </div>
            </div>
          )}

          <label style={{ display:'flex', alignItems:'center', gap:8, cursor:'pointer', color:'var(--text-muted)', fontSize:13, marginBottom:20, padding:'8px 12px', background:'var(--bg-tertiary)', borderRadius:8, border:'1px dashed var(--border)' }}>
            <FiPaperclip size={14}/>
            <span>Add attachment (preview only)</span>
            <input type="file" onChange={handleAttachment} style={{ display:'none' }}/>
          </label>

          {/* Comments */}
          <div>
            <p style={{ fontSize:12, color:'var(--text-muted)', marginBottom:12, fontWeight:600 }}>COMMENTS ({taskComments.length})</p>
            {taskComments.map(c => {
              const u = users.find(u=>u.id===c.userId);
              return (
                <div key={c.id} style={{ display:'flex', gap:10, marginBottom:16 }}>
                  <Avatar user={u} size={28}/>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                      <span style={{ fontSize:13, fontWeight:600 }}>{u?.name}</span>
                      <span style={{ fontSize:11, color:'var(--text-muted)' }}>{formatRelative(c.createdAt)}</span>
                    </div>
                    <p style={{ fontSize:13, color:'var(--text-secondary)', lineHeight:1.5, background:'var(--bg-tertiary)', padding:'8px 12px', borderRadius:8 }}>{c.text}</p>
                  </div>
                </div>
              );
            })}

            <form onSubmit={handleComment} style={{ display:'flex', gap:8, alignItems:'flex-end' }}>
              <Avatar user={currentUser} size={28}/>
              <div style={{ flex:1, position:'relative' }}>
                <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Write a comment..." rows={2} style={{ width:'100%', padding:'8px 40px 8px 12px', fontSize:13, resize:'none' }} onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){ handleComment(e); }}}/>
                <button type="submit" style={{ position:'absolute', right:8, bottom:8, background:'var(--accent)', border:'none', borderRadius:6, color:'white', cursor:'pointer', display:'flex', padding:5 }}><FiSend size={13}/></button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <TaskForm open={editOpen} onClose={()=>setEditOpen(false)} task={task}/>
    </>
  );
}