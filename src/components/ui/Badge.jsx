import React from 'react';

const priorityMap = { high:'badge-high', medium:'badge-medium', low:'badge-low' };
const statusMap = { pending:'badge-pending', inprogress:'badge-inprogress', completed:'badge-completed' };
const statusLabel = { pending:'Pending', inprogress:'In Progress', completed:'Completed' };

export function PriorityBadge({ priority }) {
  return <span className={`badge ${priorityMap[priority]||''}`}>{priority?.charAt(0).toUpperCase()+priority?.slice(1)||'None'}</span>;
}
export function StatusBadge({ status }) {
  return <span className={`badge ${statusMap[status]||''}`}>{statusLabel[status]||status}</span>;
}
export function TagBadge({ tag }) {
  return <span className="badge badge-accent" style={{ marginRight:4 }}>{tag}</span>;
}