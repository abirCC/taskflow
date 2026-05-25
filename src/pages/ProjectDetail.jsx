import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiPlus, FiList, FiGrid, FiEdit2, FiArrowLeft } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import KanbanBoard from '../components/projects/KanbanBoard';
import TaskRow from '../components/tasks/TaskRow';
import TaskDetail from '../components/tasks/TaskDetail';
import TaskForm from '../components/tasks/TaskForm';
import ProjectForm from '../components/projects/ProjectForm';
import Avatar from '../components/ui/Avatar';
import { formatDate } from '../utils/helpers';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const nav = useNavigate();
  const { projects, tasks, groups, users, currentUser } = useApp();
  const [view, setView] = useState('list');
  const [selectedTask, setSelectedTask] = useState(null);
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const project = projects.find(p => p.id === projectId);
  if (!project) return <div style={{ padding:40, textAlign:'center', color:'var(--text-muted)' }}>Project not found. <button onClick={()=>nav('/projects')} style={{ color:'var(--accent)', background:'none', border:'none', cursor:'pointer' }}>Go back</button></div>;

  const projectTasks = tasks.filter(t => t.projectId === projectId &&
    (filterStatus==='all'||t.status===filterStatus) &&
    (filterPriority==='all'||t.priority===filterPriority));
  const projectGroups = groups.filter(g => g.projectId === projectId).sort((a,b)=>a.order-b.order);
  const members = users.filter(u => project.memberIds?.includes(u.id));
  const done = tasks.filter(t=>t.projectId===projectId&&t.status==='completed').length;
  const total = tasks.filter(t=>t.projectId===projectId).length;
  const pct = total>0?Math.round(done/total*100):0;
  const isAdmin = currentUser?.role==='admin';

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      {/* Project header */}
      <div style={{ padding:'20px 24px', borderBottom:'1px solid var(--border)', background:'var(--bg-secondary)', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:14, flexWrap:'wrap' }}>
          <button onClick={()=>nav('/projects')} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', display:'flex', alignItems:'center', gap:4, fontSize:13 }}><FiArrowLeft size={15}/> Projects</button>
          <span style={{ color:'var(--border)' }}>/</span>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:24 }}>{project.icon}</span>
            <h1 style={{ fontSize:20, fontWeight:700 }}>{project.name}</h1>
            {isAdmin && <button onClick={()=>setEditOpen(true)} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', display:'flex', padding:4 }}><FiEdit2 size={14}/></button>}
          </div>
          <span style={{ fontSize:12, color:project.status==='completed'?'var(--success)':'var(--info)', background:project.status==='completed'?'rgba(52,211,153,0.1)':'rgba(96,165,250,0.1)', padding:'2px 10px', borderRadius:99, fontWeight:600 }}>{project.status}</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:20, flexWrap:'wrap' }}>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            {members.slice(0,5).map((u,i)=><Avatar key={u.id} user={u} size={28} style={{ marginLeft:i>0?-6:0, border:'2px solid var(--bg-secondary)' }}/>)}
            {members.length>5 && <span style={{ fontSize:12, color:'var(--text-muted)' }}>+{members.length-5}</span>}
            <span style={{ fontSize:12, color:'var(--text-muted)', marginLeft:6 }}>{members.length} members</span>
          </div>
          {project.dueDate && <span style={{ fontSize:12, color:'var(--text-muted)' }}>Due {formatDate(project.dueDate)}</span>}
          <div style={{ display:'flex', alignItems:'center', gap:8, flex:1, maxWidth:300 }}>
            <div className="progress-bar" style={{ flex:1 }}>
              <div className="progress-fill" style={{ width:`${pct}%`, background:project.color }}/>
            </div>
            <span style={{ fontSize:12, color:'var(--text-muted)', whiteSpace:'nowrap' }}>{pct}% ({done}/{total})</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ padding:'12px 24px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', flexShrink:0, background:'var(--bg-secondary)' }}>
        <div style={{ display:'flex', gap:4 }}>
          {[{v:'list',icon:<FiList size={16}/>},{v:'kanban',icon:<FiGrid size={16}/>}].map(({v,icon})=>(
            <button key={v} onClick={()=>setView(v)} style={{ padding:'6px 12px', borderRadius:7, border:`1px solid ${view===v?'var(--accent)':'var(--border)'}`, background:view===v?'var(--accent-soft)':'transparent', color:view===v?'var(--accent)':'var(--text-secondary)', cursor:'pointer', display:'flex', alignItems:'center', gap:5, fontSize:13, fontWeight:500 }}>
              {icon}{v.charAt(0).toUpperCase()+v.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{ padding:'6px 10px', fontSize:12 }}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="inprogress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select value={filterPriority} onChange={e=>setFilterPriority(e.target.value)} style={{ padding:'6px 10px', fontSize:12 }}>
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <button className="btn-primary" onClick={()=>setTaskFormOpen(true)} style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:6, fontSize:13 }}><FiPlus size={14}/> Add Task</button>
      </div>

      {/* Content */}
      <div style={{ flex:1, overflow:'auto', padding:view==='kanban'?'16px 24px':'0', display:'flex' }}>
        {view === 'kanban' ? (
          <KanbanBoard projectId={projectId} onTaskClick={setSelectedTask}/>
        ) : (
          <div style={{ flex:1 }}>
            {projectGroups.map(group => {
              const groupTasks = projectTasks.filter(t=>t.groupId===group.id);
              return (
                <div key={group.id}>
                  <div style={{ padding:'12px 16px', background:'var(--bg-secondary)', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ width:10, height:10, borderRadius:'50%', background:group.color, display:'inline-block' }}/>
                    <span style={{ fontWeight:700, fontSize:13 }}>{group.name}</span>
                    <span style={{ fontSize:12, color:'var(--text-muted)', background:'var(--bg-tertiary)', padding:'1px 7px', borderRadius:99 }}>{groupTasks.length}</span>
                  </div>
                  {groupTasks.map(task=><TaskRow key={task.id} task={task} onClick={()=>setSelectedTask(task)}/>)}
                  {groupTasks.length===0 && <div style={{ padding:'16px 20px', color:'var(--text-muted)', fontSize:13, borderBottom:'1px solid var(--border)' }}>No tasks in this section</div>}
                </div>
              );
            })}
            {projectGroups.length===0 && <div style={{ padding:40, textAlign:'center', color:'var(--text-muted)' }}>No sections yet. Switch to Kanban to add sections.</div>}
          </div>
        )}
      </div>

      {/* Task detail panel */}
      {selectedTask && (
        <div style={{ position:'fixed', top:0, right:0, bottom:0, width:420, zIndex:300, boxShadow:'-8px 0 32px rgba(0,0,0,0.4)' }}>
          <TaskDetail task={selectedTask} onClose={()=>setSelectedTask(null)}/>
        </div>
      )}
      <TaskForm open={taskFormOpen} onClose={()=>setTaskFormOpen(false)} projectId={projectId}/>
      <ProjectForm open={editOpen} onClose={()=>setEditOpen(false)} project={project}/>
    </div>
  );
}