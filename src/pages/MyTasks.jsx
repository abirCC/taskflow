import React, { useState } from 'react';
import { FiPlus, FiChevronRight } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import TaskRow from '../components/tasks/TaskRow';
import TaskDetail from '../components/tasks/TaskDetail';
import TaskForm from '../components/tasks/TaskForm';
import EmptyState from '../components/ui/EmptyState';
import { isOverdue, isDueSoon, formatDate } from '../utils/helpers';

function Section({ title, tasks, color, onSelect, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  if (tasks.length === 0) return null;
  return (
    <div style={{ marginBottom: 4 }}>
      <div onClick={() => setOpen(!open)} style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', userSelect: 'none' }}>
        <FiChevronRight size={14} style={{ color: 'var(--text-muted)', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s' }} />
        <span style={{ fontWeight: 700, fontSize: 13, color: color || 'var(--text-secondary)' }}>{title}</span>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '1px 8px', borderRadius: 99, fontWeight: 600 }}>{tasks.length}</span>
      </div>
      {open && tasks.map(t => <TaskRow key={t.id} task={t} onClick={() => onSelect(t)} />)}
    </div>
  );
}

export default function MyTasks() {
  const { tasks, currentUser } = useApp();
  const [selectedTask, setSelectedTask] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [priority, setPriority] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const base = tasks.filter(t =>
    (currentUser?.role === 'admin' ? true : t.assigneeId === currentUser?.id) &&
    (priority === 'all' || t.priority === priority)
  );

  const myTasks = base.filter(t => filter === 'all' || t.status === filter)
    .sort((a, b) => {
      if (sortBy === 'dueDate') return (a.dueDate || '9999') > (b.dueDate || '9999') ? 1 : -1;
      if (sortBy === 'priority') return ({ high: 0, medium: 1, low: 2 }[a.priority] || 1) - ({ high: 0, medium: 1, low: 2 }[b.priority] || 1);
      return a.title.localeCompare(b.title);
    });

  const overdue = myTasks.filter(t => isOverdue(t.dueDate) && t.status !== 'completed');
  const today = myTasks.filter(t => {
    if (!t.dueDate || t.status === 'completed' || isOverdue(t.dueDate)) return false;
    return new Date(t.dueDate).toDateString() === new Date().toDateString();
  });
  const upcoming = myTasks.filter(t => {
    if (!t.dueDate || t.status === 'completed' || isOverdue(t.dueDate)) return false;
    const d = new Date(t.dueDate);
    return d.toDateString() !== new Date().toDateString() && d > new Date();
  });
  const noDate = myTasks.filter(t => !t.dueDate && t.status !== 'completed');
  const completed = myTasks.filter(t => t.status === 'completed');

  const counts = { all: base.length, pending: base.filter(t => t.status === 'pending').length, inprogress: base.filter(t => t.status === 'inprogress').length, completed: base.filter(t => t.status === 'completed').length };

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px 14px', borderBottom: '1px solid var(--border)', flexShrink: 0, background: 'var(--bg-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 3 }}>{currentUser?.role === 'admin' ? 'All Tasks' : 'My Tasks'}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{myTasks.length} tasks shown</p>
            </div>
            <button className="btn-primary" onClick={() => setFormOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiPlus size={15} /> New Task</button>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {[['all', 'All', counts.all], ['pending', 'Pending', counts.pending], ['inprogress', 'In Progress', counts.inprogress], ['completed', 'Completed', counts.completed]].map(([v, l, c]) => (
              <button key={v} onClick={() => setFilter(v)} style={{ padding: '5px 14px', borderRadius: 7, border: `1px solid ${filter === v ? 'var(--accent)' : 'var(--border)'}`, background: filter === v ? 'var(--accent-soft)' : 'transparent', color: filter === v ? 'var(--accent)' : 'var(--text-secondary)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>{l} ({c})</button>
            ))}
            <select value={priority} onChange={e => setPriority(e.target.value)} style={{ padding: '5px 10px', fontSize: 12, marginLeft: 'auto' }}>
              <option value="all">All Priority</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: '5px 10px', fontSize: 12 }}>
              <option value="dueDate">Sort: Due Date</option>
              <option value="priority">Sort: Priority</option>
              <option value="title">Sort: Title A-Z</option>
            </select>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {myTasks.length === 0 ? (
            <EmptyState icon="✅" title="All caught up!" desc="No tasks match your current filters." action={<button className="btn-primary" onClick={() => setFormOpen(true)}><FiPlus size={14} /> Create Task</button>} />
          ) : filter === 'all' ? (
            <>
              <Section title="Overdue" tasks={overdue} color="var(--danger)" onSelect={setSelectedTask} />
              <Section title="Due Today" tasks={today} color="var(--warning)" onSelect={setSelectedTask} />
              <Section title="Upcoming" tasks={upcoming} color="var(--info)" onSelect={setSelectedTask} />
              <Section title="No Due Date" tasks={noDate} color="var(--text-secondary)" onSelect={setSelectedTask} />
              <Section title="Completed" tasks={completed} color="var(--success)" onSelect={setSelectedTask} defaultOpen={false} />
            </>
          ) : myTasks.map(t => <TaskRow key={t.id} task={t} onClick={() => setSelectedTask(t)} />)}
        </div>
      </div>

      {selectedTask && (
        <div style={{ width: 420, flexShrink: 0, borderLeft: '1px solid var(--border)', height: '100%', overflowY: 'auto' }}>
          <TaskDetail task={selectedTask} onClose={() => setSelectedTask(null)} />
        </div>
      )}
      <TaskForm open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
}
