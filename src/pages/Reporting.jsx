import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/ui/Avatar';
import { formatDate } from '../utils/helpers';

function Bar({ value, max, color, label }) {
  const pct = max > 0 ? (value/max*100) : 0;
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
        <span style={{ fontSize:13, color:'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontSize:13, fontWeight:600 }}>{value}</span>
      </div>
      <div className="progress-bar" style={{ height:8 }}>
        <div className="progress-fill" style={{ width:`${pct}%`, background:color }}/>
      </div>
    </div>
  );
}

export default function Reporting() {
  const { tasks, projects, users, currentUser } = useApp();
  const [timeRange, setTimeRange] = useState('all');

  const total = tasks.length;
  const completed = tasks.filter(t=>t.status==='completed').length;
  const inProgress = tasks.filter(t=>t.status==='inprogress').length;
  const pending = tasks.filter(t=>t.status==='pending').length;
  const overdue = tasks.filter(t=>t.dueDate&&new Date(t.dueDate)<new Date()&&t.status!=='completed').length;
  const high = tasks.filter(t=>t.priority==='high').length;
  const medium = tasks.filter(t=>t.priority==='medium').length;
  const low = tasks.filter(t=>t.priority==='low').length;

  const projectStats = projects.map(p=>{
    const ptasks = tasks.filter(t=>t.projectId===p.id);
    const done = ptasks.filter(t=>t.status==='completed').length;
    return { ...p, taskCount:ptasks.length, done, pct:ptasks.length>0?Math.round(done/ptasks.length*100):0 };
  }).sort((a,b)=>b.taskCount-a.taskCount);

  const userStats = users.map(u=>{
    const utasks = tasks.filter(t=>t.assigneeId===u.id);
    const done = utasks.filter(t=>t.status==='completed').length;
    const active = utasks.filter(t=>t.status==='inprogress').length;
    return { ...u, taskCount:utasks.length, done, active, pct:utasks.length>0?Math.round(done/utasks.length*100):0 };
  }).sort((a,b)=>b.taskCount-a.taskCount);

  const completionRate = total>0?Math.round(completed/total*100):0;

  const StatCard = ({title, value, sub, color, icon}) => (
    <div className="stat-card">
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <span style={{ fontSize:24 }}>{icon}</span>
        <span style={{ fontSize:11, color:'var(--text-muted)', background:'var(--bg-tertiary)', padding:'2px 8px', borderRadius:6 }}>{sub}</span>
      </div>
      <div style={{ fontSize:36, fontWeight:700, color, marginBottom:4, fontFamily:'Space Grotesk,sans-serif' }}>{value}</div>
      <div style={{ fontSize:13, color:'var(--text-secondary)' }}>{title}</div>
    </div>
  );

  return (
    <div style={{ padding:24, maxWidth:1200, margin:'0 auto' }}>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:700, marginBottom:4 }}>Reporting</h1>
        <p style={{ color:'var(--text-secondary)', fontSize:14 }}>Workspace analytics and insights</p>
      </div>

      {/* Overview cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:14, marginBottom:28 }}>
        <StatCard title="Total Tasks" value={total} sub="workspace" color="var(--accent)" icon="📋"/>
        <StatCard title="Completed" value={completed} sub={`${completionRate}%`} color="var(--success)" icon="✅"/>
        <StatCard title="In Progress" value={inProgress} sub="active" color="var(--info)" icon="⚡"/>
        <StatCard title="Pending" value={pending} sub="queued" color="var(--warning)" icon="🕐"/>
        <StatCard title="Overdue" value={overdue} sub="urgent" color="var(--danger)" icon="🚨"/>
        <StatCard title="Projects" value={projects.length} sub={`${projects.filter(p=>p.status==='active').length} active`} color="var(--orange)" icon="📁"/>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:20 }}>
        {/* Status breakdown */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
          <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Task Status</h2>
          <Bar value={completed} max={total} color="var(--success)" label="Completed"/>
          <Bar value={inProgress} max={total} color="var(--info)" label="In Progress"/>
          <Bar value={pending} max={total} color="var(--warning)" label="Pending"/>
          <Bar value={overdue} max={total} color="var(--danger)" label="Overdue"/>
          {/* Visual donut-like summary */}
          <div style={{ marginTop:20, display:'flex', gap:10, flexWrap:'wrap' }}>
            {[['Completed',completed,'var(--success)'],['In Progress',inProgress,'var(--info)'],['Pending',pending,'var(--warning)']].map(([l,v,c])=>(
              <div key={l} style={{ flex:1, minWidth:80, background:'var(--bg-tertiary)', borderRadius:10, padding:'12px 10px', textAlign:'center' }}>
                <div style={{ fontSize:22, fontWeight:700, color:c, fontFamily:'Space Grotesk,sans-serif' }}>{v}</div>
                <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Priority breakdown */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
          <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Priority Distribution</h2>
          <Bar value={high} max={total} color="var(--danger)" label="🔴 High Priority"/>
          <Bar value={medium} max={total} color="var(--warning)" label="🟡 Medium Priority"/>
          <Bar value={low} max={total} color="var(--success)" label="🟢 Low Priority"/>
          <div style={{ marginTop:24, padding:16, background:'var(--bg-tertiary)', borderRadius:10 }}>
            <p style={{ fontSize:13, color:'var(--text-secondary)', marginBottom:8 }}>Overall Completion Rate</p>
            <div style={{ fontSize:42, fontWeight:700, color:'var(--accent)', fontFamily:'Space Grotesk,sans-serif' }}>{completionRate}%</div>
            <div className="progress-bar" style={{ marginTop:10, height:8 }}>
              <div className="progress-fill" style={{ width:`${completionRate}%`, background:'var(--accent)' }}/>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        {/* Project breakdown */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
          <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Projects Progress</h2>
          {projectStats.map(p=>(
            <div key={p.id} style={{ marginBottom:14 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                <span style={{ fontSize:16 }}>{p.icon}</span>
                <span style={{ fontSize:13, fontWeight:600, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.name}</span>
                <span style={{ fontSize:12, color:'var(--text-muted)', flexShrink:0 }}>{p.done}/{p.taskCount}</span>
                <span style={{ fontSize:12, fontWeight:700, color:p.pct===100?'var(--success)':'var(--text-primary)', flexShrink:0 }}>{p.pct}%</span>
              </div>
              <div className="progress-bar" style={{ height:6 }}>
                <div className="progress-fill" style={{ width:`${p.pct}%`, background:p.color }}/>
              </div>
            </div>
          ))}
          {projectStats.length===0&&<p style={{ color:'var(--text-muted)', fontSize:13 }}>No projects yet</p>}
        </div>

        {/* Team performance */}
        <div style={{ background:'var(--bg-card)', border:'1px solid var(--border)', borderRadius:14, padding:20 }}>
          <h2 style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>Team Performance</h2>
          {userStats.map(u=>(
            <div key={u.id} style={{ marginBottom:16 }}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                <Avatar user={u} size={28}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:13, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{u.name}</span>
                    <span style={{ fontSize:12, color:'var(--text-muted)', flexShrink:0 }}>{u.done}/{u.taskCount} done</span>
                  </div>
                  <div style={{ display:'flex', gap:6, marginTop:2 }}>
                    <span style={{ fontSize:11, color:'var(--info)' }}>{u.active} active</span>
                    <span style={{ fontSize:11, color:'var(--text-muted)' }}>·</span>
                    <span style={{ fontSize:11, color:'var(--text-muted)', textTransform:'capitalize' }}>{u.role}</span>
                  </div>
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:u.pct===100?'var(--success)':'var(--text-primary)', flexShrink:0 }}>{u.pct}%</span>
              </div>
              <div className="progress-bar" style={{ height:5 }}>
                <div className="progress-fill" style={{ width:`${u.pct}%`, background:u.color||'var(--accent)' }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}