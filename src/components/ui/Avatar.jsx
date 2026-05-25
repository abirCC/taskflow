import React from 'react';
import { getInitials } from '../../utils/helpers';

export default function Avatar({ user, size = 32, style = {} }) {
  if (!user) return null;
  const initials = getInitials(user.name);
  return (
    <div className="avatar" style={{ width:size, height:size, background:user.color||'#7c6ff7', color:'white', fontSize:size*0.35, ...style }}
      title={user.name}>
      {initials}
    </div>
  );
}