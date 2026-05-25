import React from 'react';
import { FiCircle, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import Avatar from '../ui/Avatar';
import { PriorityBadge } from '../ui/Badge';
import { formatDate, isOverdue, isDueSoon } from '../../utils/helpers';

export default function TaskRow({ task, onClick }) {
  const { users, updateTask } = useApp();
  const assignee = users.find(u => u.id === task.assigneeId);
  const overdue = isOverdue(task.dueDate) && task.status !== 'completed';
  const dueSoon = isDueSoon(task.dueDate) && task.status !== 'completed';

  const toggleComplete = (e) => {
    e.stopPropagation();
    updateTask({ ...task, status: task.status === 'completed' ? 'pending' : 'completed' });
  };

  return (
    <div className="task-row" onClick={onClick}>
      <button onClick={toggleComplete} style={{ background:'none', border:'none', cursor:'pointer', color:task.status==='completed'?'var(--success)':'var(--text-muted)', display:'flex', flexShrink:0, padding:0 }}>
        {task.status==='completed' ? <FiCheckCircle size={18}/> : <FiCircle size={18}/>}
      </button>
      <span style={{ flex:1, fontSize:14, textDecoration:task.status==='completed'?'line-through':'none', color:task.status==='completed'?'var(--text-muted)':'var(--text-primary)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{task.title}</span>
      <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
        <PriorityBadge priority={task.priority}/>
        {task.dueDate && (
          <span style={{ fontSize:12, color:overdue?'var(--danger)':dueSoon?'var(--warning)':'var(--text-muted)', whiteSpace:'nowrap' }}>
            {overdue && <FiAlertCircle size={12} style={{ marginRight:3 }}/>}
            {formatDate(task.dueDate)}
          </span>
        )}
        {assignee && <Avatar user={assignee} size={24}/>}
      </div>
    </div>
  );
}