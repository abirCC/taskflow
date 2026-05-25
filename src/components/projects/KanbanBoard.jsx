import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import { PriorityBadge, StatusBadge } from '../ui/Badge';
import Avatar from '../ui/Avatar';
import { formatDate, isOverdue } from '../../utils/helpers';
import TaskForm from '../tasks/TaskForm';

function KanbanCard({ task, onClick }) {
  const { users } = useApp();
  const assignee = users.find(u => u.id === task.assigneeId);
  const overdue = isOverdue(task.dueDate) && task.status !== 'completed';
  return (
    <div onClick={onClick} style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:10, padding:14, marginBottom:8, cursor:'pointer', transition:'all 0.15s', borderLeft:`3px solid ${task.priority==='high'?'var(--danger)':task.priority==='medium'?'var(--warning)':'var(--success)'}` }}
      onMouseEnter={e=>e.currentTarget.style.borderColor='var(--border-light)'}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.borderLeftColor=task.priority==='high'?'var(--danger)':task.priority==='medium'?'var(--warning)':'var(--success)'; }}>
      <p style={{ fontSize:13, fontWeight:600, marginBottom:10, lineHeight:1.4 }}>{task.title}</p>
      {task.tags?.length > 0 && (
        <div style={{ display:'flex', flexWrap:'wrap', gap:4, marginBottom:10 }}>
          {task.tags.slice(0,3).map(t=><span key={t} style={{ fontSize:10, background:'var(--accent-soft)', color:'var(--accent)', padding:'1px 6px', borderRadius:4 }}>{t}</span>)}
        </div>
      )}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <PriorityBadge priority={task.priority}/>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          {task.dueDate && <span style={{ fontSize:11, color:overdue?'var(--danger)':'var(--text-muted)' }}>{formatDate(task.dueDate)}</span>}
          {assignee && <Avatar user={assignee} size={22}/>}
        </div>
      </div>
    </div>
  );
}

export default function KanbanBoard({ projectId, onTaskClick }) {
  const { tasks, groups, addGroup } = useApp();
  const [newTaskForm, setNewTaskForm] = useState(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [addingGroup, setAddingGroup] = useState(false);

  const projectGroups = groups.filter(g => g.projectId === projectId).sort((a,b)=>a.order-b.order);
  const projectTasks = tasks.filter(t => t.projectId === projectId);

  const handleAddGroup = (e) => {
    e.preventDefault();
    if (!newGroupName.trim()) return;
    addGroup({ projectId, name: newGroupName.trim(), color: '#7c6ff7', order: projectGroups.length });
    setNewGroupName(''); setAddingGroup(false);
  };

  const COLORS = ['#7c6ff7','#34d399','#60a5fa','#fb923c','#f87171'];

  return (
    <div style={{ display:'flex', gap:16, overflowX:'auto', padding:'4px 0 16px', alignItems:'flex-start' }}>
      {projectGroups.map((group, gi) => {
        const groupTasks = projectTasks.filter(t => t.groupId === group.id);
        const color = COLORS[gi % COLORS.length];
        return (
          <div key={group.id} className="kanban-col" style={{ minWidth:280, maxWidth:300 }}>
            <div style={{ padding:'14px 14px 10px', borderBottom:'1px solid var(--border)' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:10, height:10, borderRadius:'50%', background:color, flexShrink:0, display:'inline-block' }}/>
                  <span style={{ fontWeight:700, fontSize:13 }}>{group.name}</span>
                  <span style={{ background:'var(--bg-tertiary)', color:'var(--text-muted)', fontSize:11, padding:'1px 7px', borderRadius:99, fontWeight:600 }}>{groupTasks.length}</span>
                </div>
                <button onClick={()=>setNewTaskForm(group.id)} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', display:'flex', alignItems:'center', padding:4, borderRadius:6 }} title="Add task"><FiPlus size={16}/></button>
              </div>
            </div>
            <div style={{ padding:10, minHeight:100 }}>
              {groupTasks.map(task => <KanbanCard key={task.id} task={task} onClick={()=>onTaskClick(task)}/>)}
              {groupTasks.length === 0 && <div style={{ padding:'20px', textAlign:'center', color:'var(--text-muted)', fontSize:12 }}>No tasks yet</div>}
            </div>
          </div>
        );
      })}

      {/* Add Group */}
      <div style={{ minWidth:240, flexShrink:0 }}>
        {addingGroup ? (
          <form onSubmit={handleAddGroup} style={{ background:'var(--bg-secondary)', border:'1px solid var(--border)', borderRadius:12, padding:14 }}>
            <input autoFocus value={newGroupName} onChange={e=>setNewGroupName(e.target.value)} placeholder="Group name..." style={{ width:'100%', padding:'8px 12px', fontSize:13, marginBottom:10 }}/>
            <div style={{ display:'flex', gap:8 }}>
              <button type="submit" className="btn-primary" style={{ flex:1, padding:'7px' }}>Add</button>
              <button type="button" className="btn-ghost" onClick={()=>setAddingGroup(false)} style={{ flex:1, padding:'7px' }}>Cancel</button>
            </div>
          </form>
        ) : (
          <button onClick={()=>setAddingGroup(true)} style={{ width:'100%', background:'none', border:'1px dashed var(--border)', borderRadius:12, padding:'14px', color:'var(--text-muted)', cursor:'pointer', fontSize:13, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            <FiPlus size={16}/> Add Section
          </button>
        )}
      </div>

      <TaskForm open={!!newTaskForm} onClose={()=>setNewTaskForm(null)} projectId={projectId} groupId={newTaskForm}/>
    </div>
  );
}