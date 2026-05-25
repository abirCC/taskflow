import React from 'react';
import { FiMenu } from 'react-icons/fi';
import SearchBar from '../ui/SearchBar';
import Notifications from '../ui/Notifications';
import Avatar from '../ui/Avatar';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ onMenuClick }) {
  const { currentUser } = useApp();
  const nav = useNavigate();
  return (
    <header style={{ height:56, borderBottom:'1px solid var(--border)', background:'var(--bg-secondary)', display:'flex', alignItems:'center', gap:12, padding:'0 16px', flexShrink:0, position:'sticky', top:0, zIndex:100 }}>
      <button onClick={onMenuClick} style={{ background:'none', border:'none', color:'var(--text-secondary)', cursor:'pointer', display:'flex', alignItems:'center', padding:6, borderRadius:8 }}>
        <FiMenu size={20}/>
      </button>
      <SearchBar />
      <div style={{ display:'flex', alignItems:'center', gap:4, marginLeft:'auto' }}>
        <Notifications />
        <button onClick={()=>nav('/settings')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', padding:4 }}>
          <Avatar user={currentUser} size={30}/>
        </button>
      </div>
    </header>
  );
}