import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiTrendingUp, FiCheckSquare, FiClock, FiAlertTriangle, FiArrowRight } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';
import { PriorityBadge, StatusBadge } from '../components/ui/Badge';
import TaskDetail from '../components/tasks/TaskDetail';
import TaskForm from '../components/tasks/TaskForm';
import ProjectForm from '../components/projects/ProjectForm';
import { formatDate, isOverdue, isDueSoon, formatRelative } from '../utils/helpers';

export default function Dashboard() {
  const { currentUser, tasks, projects, users, groups } = useApp();
  const nav = useNavigate();
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [projectFormOpen, setProjectFormOpen] = useState(false);

  const myTasks = tasks.filter(t => t.assigneeId === currentUser?.id);
  const allTasks = currentUser?.role === 'admin' ? tasks : myTasks;
  const completedCount = allTasks.filter(t => t.status === 'completed').length;
  const inProgressCount = allTasks.filter(t => t.status === 'inprogress').length;
  const overdueCount = allTasks.filter(t => isOverdue(t.dueDate) && t.status !== 'completed').length;
  const totalCount = allTasks.length;
  const completionRate = totalCount > 0 ? Math.round(completedCount/totalCount*100) : 0;

  const recentTasks = [...allTasks].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,8);
  const urgentTasks = allTasks.filter(t => (isOverdue(t.dueDate)||isDueSoon(t.dueDate)) && t.status!=='completed').slice(0,5);
  const activeProjects = projects.filter(p => p.status==='active').slice(0,4);

  const stats = [
    { label:'Total Tasks', value:totalCount, icon:'📋', color:'var(--accent)', sub:`${completionRate}% done` },
    { label:'Completed', value:completedCount, icon:'✅', color:'var(--success)', sub:'this workspace' },
    { label:'In Progress', value:inProgressCount, icon:'⚡', color:'var(--info)', sub:'active now' },
    { label:'Overdue', value:overdueCount, icon:'🚨', color:'var(--danger)', sub:overdueCount>0?'needs attention':'all good!' },
  ];

  return (
    <div style={{ padding:24, maxWidth:1400, margin:'0 auto' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:28, flexWrap:'wrap', gap:12 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:700, marginBottom:4 }}>
            Good {new Date().getHours()<12?'morning':new Date().getHours()<17?'afternoon':'evening'}, {currentUser?.name?.split(' ')[0]} 👋
          </h1>
          <p style={{ color:'var(--text-secondary)', fontSize:15 }}>Here's what's happening across your workspace</p>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          {currentUser?.role==='admin' && <button className="btn-ghost" onClick={()=>setProjectFormOpen(true)} style={{ display:'flex', alignItems:'center', gap:6, fontSize:14 }}><FiPlus size={15}/> New Project</button>}
          <button className="btn-primary" onClick={()=>setTaskFormOpen(true)} style={{ display:'flex', alignItems:'center', gap:6, fontSize:14 }}><FiPlus size={15}/> New Task</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:16, marginBottom:28 }}>
        {stats.map((s,i) => (
          <div key={i} className="stat-card">
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 }}>
              <span style={{ fontSize:26 }}>{s.icon}</span>
              <span style={{ fontSize:11, color:'var(--text-muted)', background:'var(--bg-tertiary)', padding:'3px 8px', borderRadius:6 }}>{s.sub}</span>
            </div>
            <div style={{ fontSize:34, fontWeight:700, color:s.color, marginBottom:4, fontFamily:'Space Grotesk,sans-serif' }}>{s.value}</div>
            <div style={{ fontSize:13, color:'var(--text-secondary)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:20 }}>
        <div>
          {/* Active Projects */}
          {activeProjects.length > 0 && (
            <div style={{ marginBottom:24 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
                <h2 style={{ fontSize:17, fontWeight:700 }}>Active Projects</h2>
                <button onClick={()=>nav('/projects')} style={{ background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontSize:13, display:'flex', alignItems:'center', gap:4 }}>View all <FiArrowRight size={14}/></button>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:12 }}>
                {activeProjects.map(p => {
                  const ptasks = tasks.filter(t=>t.projectId===p.id);
                  const done = ptasks.filter(t=>t.status==='completed').length;
                  const pct = ptasks.length>0 ? Math.round(done/ptasks.length*100) : 0;
                  const members = users.filter(u=>p.memberIds?.includes(u.id));
                  return (
                    <div key={p.id} onClick={()=>nav('/projects/'+p.id)} style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:12, padding:16, cursor:'pointer', transition:'all 0.15s', borderTop:`3px solid ${p.color}` }}
                      onMouseEnter={e=>e.currentTarget.style.borderColor=p.color} onMouseLeave={e=>{ e.currentTarget.style.borderTopColor=p.color; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.borderTopColor=p.color; }}>
                      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
                        <span style={{ fontSize:22 }}>{p.icon}</span>
                        <div style={{ flex:1, minWidth:0 }}>
                          <p style={{ fontWeight:700, fontSize:14, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.name}</p>
                          <p style={{ fontSize:11, color:'var(--text-muted)' }}>{ptasks.length} tasks · {p.category}</p>
                        </div>
                      </div>
                      <div className="progress-bar" style={{ marginBottom:8 }}>
                        <div className="progress-fill" style={{ width:`${pct}%`, background:p.color }}/>
                      </div>
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                        <span style={{ fontSize:12, color:'var(--text-muted)' }}>{pct}% complete</span>
                        <div style={{ display:'flex' }}>
                          {members.slice(0,3).map((u,i)=><Avatar key={u.id} user={u} size={22} style={{ marginLeft: i>0?-6:0, border:'2px solid var(--bg-card)' }}/>)}
                          {members.length>3 && <span style={{ width:22, height:22, borderRadius:'50%', background:'var(--bg-tertiary)', fontSize:10, display:'flex', alignItems:'center', justifyContent:'center', marginLeft:-6, border:'2px solid var(--bg-card)', color:'var(--text-muted)' }}>+{members.length-3}</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Recent Tasks */}
          <div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
              <h2 style={{ fontSize:17, fontWeight:700 }}>Recent Tasks</h2>
              <button onClick={()=>nav('/my-tasks')} style={{ background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontSize:13, display:'flex', alignItems:'center', gap:4 }}>See all <FiArrowRight size={14}/></button>
            </div>
            <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden' }}>
              <div style={{ padding:'10px 16px', borderBottom:'1px solid var(--border)', display:'grid', gridTemplateColumns:'1fr 90px 100px 32px', gap:8 }}>
                {['Task','Priority','Due Date',''].map((h,i)=><span key={i} style={{ fontSize:11, fontWeight:600, color:'var(--text-muted)', letterSpacing:'0.05em' }}>{h}</span>)}
              </div>
              {recentTasks.length === 0 && <div style={{ padding:40, textAlign:'center', color:'var(--text-muted)' }}>No tasks yet</div>}
              {recentTasks.map(task => {
                const assignee = users.find(u=>u.id===task.assigneeId);
                const overdue = isOverdue(task.dueDate) && task.status!=='completed';
                return (
                  <div key={task.id} onClick={()=>setSelectedTask(task)} style={{ padding:'11px 16px', borderBottom:'1px solid var(--border)', display:'grid', gridTemplateColumns:'1fr 90px 100px 32px', gap:8, alignItems:'center', cursor:'pointer', transition:'background 0.15s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--bg-hover)'}
                    onMouseLeave={e=>e.currentTarget.style.background=''}>
                    <div style={{ overflow:'hidden' }}>
                      <p style={{ fontSize:13, fontWeight:500, textDecoration:task.status==='completed'?'line-through':'none', color:task.status==='completed'?'var(--text-muted)':'var(--text-primary)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{task.title}</p>
                    </div>
                    <PriorityBadge priority={task.priority}/>
                    <span style={{ fontSize:12, color:overdue?'var(--danger)':'var(--text-muted)' }}>{task.dueDate?formatDate(task.dueDate):'—'}</span>
                    {assignee && <Avatar user={assignee} size={26}/>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Urgent */}
          {urgentTasks.length > 0 && (
            <div style={{ background:'var(--bg-card)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:12, padding:16, marginBottom:20 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
                <FiAlertTriangle size={16} style={{ color:'var(--danger)' }}/>
                <h3 style={{ fontSize:14, fontWeight:700 }}>Needs Attention</h3>
                <span style={{ marginLeft:'auto', background:'rgba(248,113,113,0.15)', color:'var(--danger)', fontSize:11, padding:'1px 7px', borderRadius:99, fontWeight:600 }}>{urgentTasks.length}</span>
              </div>
              {urgentTasks.map(t => (
                <div key={t.id} onClick={()=>setSelectedTask(t)} style={{ padding:'9px 0', borderBottom:'1px solid var(--border)', cursor:'pointer', display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:isOverdue(t.dueDate)?'var(--danger)':'var(--warning)', flexShrink:0 }}/>
                  <span style={{ fontSize:13, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.title}</span>
                  <span style={{ fontSize:11, color:'var(--danger)', flexShrink:0 }}>{t.dueDate?formatDate(t.dueDate):''}</span>
                </div>
              ))}
            </div>
          )}

          {/* Team activity */}
          <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:12, padding:16 }}>
            <h3 style={{ fontSize:14, fontWeight:700, marginBottom:14 }}>Team Members</h3>
            {users.slice(0,5).map(u => {
              const userTasks = tasks.filter(t=>t.assigneeId===u.id);
              const done = userTasks.filter(t=>t.status==='completed').length;
              const pct = userTasks.length>0 ? Math.round(done/userTasks.length*100) : 0;
              return (
                <div key={u.id} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                  <Avatar user={u} size={32}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                      <span style={{ fontSize:13, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{u.name}</span>
                      <span style={{ fontSize:11, color:'var(--text-muted)', flexShrink:0 }}>{done}/{userTasks.length}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width:`${pct}%`, background:u.color||'var(--accent)' }}/>
                    </div>
                  </div>
                </div>
              );
            })}
            <button onClick={()=>nav('/team')} style={{ width:'100%', marginTop:8, background:'none', border:'1px solid var(--border)', borderRadius:8, padding:'8px', color:'var(--text-secondary)', cursor:'pointer', fontSize:13 }}>View Full Team →</button>
          </div>
        </div>
      </div>

      {/* Task Detail Panel */}
      {selectedTask && (
        <div style={{ position:'fixed', top:0, right:0, bottom:0, width:420, zIndex:300, boxShadow:'-8px 0 32px rgba(0,0,0,0.4)' }}>
          <TaskDetail task={selectedTask} onClose={()=>setSelectedTask(null)}/>
        </div>
      )}

      <TaskForm open={taskFormOpen} onClose={()=>setTaskFormOpen(false)}/>
      <ProjectForm open={projectFormOpen} onClose={()=>setProjectFormOpen(false)}/>
    </div>
  );
}