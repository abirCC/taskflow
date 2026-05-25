import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiCheckSquare, FiFolder, FiUsers, FiBarChart2, FiSettings, FiZap, FiLogOut, FiX, FiPlus } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import Avatar from '../ui/Avatar';

const navItems = [
  { to:'/dashboard', icon:<FiHome size={17}/>, label:'Home' },
  { to:'/my-tasks', icon:<FiCheckSquare size={17}/>, label:'My Tasks' },
  { to:'/projects', icon:<FiFolder size={17}/>, label:'Projects' },
  { to:'/team', icon:<FiUsers size={17}/>, label:'Team' },
  { to:'/reporting', icon:<FiBarChart2 size={17}/>, label:'Reporting' },
  { to:'/settings', icon:<FiSettings size={17}/>, label:'Settings' },
];

export default function Sidebar({ open, onClose }) {
  const { currentUser, logout, projects } = useApp();
  const nav = useNavigate();

  const handleLogout = () => { logout(); nav('/login'); };

  return (
    <>
      {open && <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:499, display:'none' }} className="mobile-overlay"/>}
      <aside className={`sidebar${open?' open':''}`} style={{ width:240, height:'100vh', display:'flex', flexDirection:'column', flexShrink:0, overflowY:'auto' }}>
        {/* Logo */}
        <div style={{ padding:'20px 16px 12px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:32, height:32, background:'var(--accent)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <FiZap size={16} color="white"/>
            </div>
            <span style={{ fontWeight:700, fontSize:17, fontFamily:'Space Grotesk,sans-serif' }}>TaskFlow</span>
          </div>
          <button onClick={onClose} style={{ display:'none', background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer' }} className="sidebar-close"><FiX size={18}/></button>
        </div>

        {/* Nav */}
        <nav style={{ padding:'8px 8px', flex:1 }}>
          <p style={{ fontSize:11, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.07em', padding:'6px 12px 4px', marginBottom:2 }}>WORKSPACE</p>
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} className={({isActive})=>`nav-item${isActive?' active':''}`} style={{ display:'flex', marginBottom:2 }}>
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          {/* Recent Projects */}
          <div style={{ marginTop:16 }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'6px 12px 4px', marginBottom:2 }}>
              <p style={{ fontSize:11, color:'var(--text-muted)', fontWeight:600, letterSpacing:'0.07em' }}>PROJECTS</p>
              <NavLink to="/projects" style={{ color:'var(--text-muted)', display:'flex' }}><FiPlus size={14}/></NavLink>
            </div>
            {projects.slice(0,5).map(p => (
              <NavLink key={p.id} to={`/projects/${p.id}`} className={({isActive})=>`nav-item${isActive?' active':''}`} style={{ display:'flex', marginBottom:2, gap:8 }}>
                <span style={{ fontSize:14 }}>{p.icon}</span>
                <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.name}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User footer */}
        <div style={{ padding:'12px 8px', borderTop:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 12px', borderRadius:8 }}>
            <Avatar user={currentUser} size={32}/>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:13, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{currentUser?.name}</p>
              <p style={{ fontSize:11, color:'var(--text-muted)', textTransform:'capitalize' }}>{currentUser?.role}</p>
            </div>
            <button onClick={handleLogout} title="Sign out" style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', display:'flex', alignItems:'center', padding:4, borderRadius:6, flexShrink:0 }}>
              <FiLogOut size={15}/>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}