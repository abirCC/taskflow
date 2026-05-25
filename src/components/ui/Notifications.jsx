import React, { useState, useRef, useEffect } from 'react';
import { FiBell, FiCheck } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import { formatRelative } from '../../utils/helpers';

export default function Notifications() {
  const { notifications, currentUser, markNotificationRead, markAllRead } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const mine = notifications.filter(n => n.userId === currentUser?.id);
  const unread = mine.filter(n => !n.read).length;

  useEffect(() => {
    const h = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const icons = { task_assigned:'📋', comment:'💬', status_update:'✅' };

  return (
    <div ref={ref} style={{ position:'relative' }}>
      <button onClick={()=>setOpen(!open)} style={{ position:'relative', background:'none', border:'none', color:'var(--text-secondary)', cursor:'pointer', padding:8, borderRadius:8, display:'flex', alignItems:'center' }}>
        <FiBell size={18}/>
        {unread>0 && <span style={{ position:'absolute', top:4, right:4, width:8, height:8, background:'var(--danger)', borderRadius:'50%', border:'2px solid var(--bg-secondary)' }}/>}
      </button>
      {open && (
        <div className="dropdown" style={{ position:'absolute', top:'calc(100% + 8px)', right:0, width:320 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 14px', borderBottom:'1px solid var(--border)' }}>
            <span style={{ fontWeight:600, fontSize:14 }}>Notifications</span>
            {unread>0 && <button onClick={markAllRead} style={{ background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontSize:12, display:'flex', alignItems:'center', gap:4 }}><FiCheck size={12}/> Mark all read</button>}
          </div>
          <div style={{ maxHeight:340, overflowY:'auto' }}>
            {mine.length === 0 ? (
              <div style={{ padding:'24px 14px', textAlign:'center', color:'var(--text-muted)', fontSize:13 }}>No notifications</div>
            ) : mine.slice(0,10).map(n => (
              <div key={n.id} onClick={()=>markNotificationRead(n.id)} className="dropdown-item" style={{ padding:'12px 14px', alignItems:'flex-start', gap:10, background:n.read?'':'rgba(124,111,247,0.04)', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:18, flexShrink:0 }}>{icons[n.type]||'🔔'}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:13, color:'var(--text-primary)', lineHeight:1.4, marginBottom:3 }}>{n.message}</p>
                  <p style={{ fontSize:11, color:'var(--text-muted)' }}>{formatRelative(n.createdAt)}</p>
                </div>
                {!n.read && <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--accent)', flexShrink:0, marginTop:4 }}/>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}