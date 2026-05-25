import React from 'react';

export default function EmptyState({ icon, title, desc, action }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'60px 24px', textAlign:'center' }}>
      <div style={{ fontSize:48, marginBottom:16 }}>{icon}</div>
      <h3 style={{ fontSize:18, fontWeight:600, marginBottom:8 }}>{title}</h3>
      <p style={{ color:'var(--text-secondary)', fontSize:14, maxWidth:300, marginBottom:action?24:0 }}>{desc}</p>
      {action}
    </div>
  );
}