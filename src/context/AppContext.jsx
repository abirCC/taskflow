import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { storage, generateId } from '../utils/helpers';
import { seedUsers, seedProjects, seedGroups, seedTasks, seedComments, seedNotifications } from '../data/seed';

const AppContext = createContext(null);

const initState = () => {
  const seeded = storage.get('tf_seeded');
  if (!seeded) {
    storage.set('tf_users', seedUsers);
    storage.set('tf_projects', seedProjects);
    storage.set('tf_groups', seedGroups);
    storage.set('tf_tasks', seedTasks);
    storage.set('tf_comments', seedComments);
    storage.set('tf_notifications', seedNotifications);
    storage.set('tf_seeded', true);
  }
  return {
    currentUser: storage.get('tf_currentUser'),
    users: storage.get('tf_users') || [],
    projects: storage.get('tf_projects') || [],
    groups: storage.get('tf_groups') || [],
    tasks: storage.get('tf_tasks') || [],
    comments: storage.get('tf_comments') || [],
    notifications: storage.get('tf_notifications') || [],
    preferences: storage.get('tf_preferences') || { sidebarCollapsed: false },
  };
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN': {
      storage.set('tf_currentUser', action.user);
      return { ...state, currentUser: action.user };
    }
    case 'LOGOUT': {
      storage.remove('tf_currentUser');
      return { ...state, currentUser: null };
    }
    case 'ADD_USER': {
      const users = [...state.users, action.user];
      storage.set('tf_users', users);
      return { ...state, users };
    }
    case 'UPDATE_USER': {
      const users = state.users.map(u => u.id === action.user.id ? action.user : u);
      const currentUser = state.currentUser?.id === action.user.id ? action.user : state.currentUser;
      storage.set('tf_users', users);
      if (currentUser !== state.currentUser) storage.set('tf_currentUser', currentUser);
      return { ...state, users, currentUser };
    }
    case 'ADD_PROJECT': {
      const projects = [...state.projects, action.project];
      storage.set('tf_projects', projects);
      return { ...state, projects };
    }
    case 'UPDATE_PROJECT': {
      const projects = state.projects.map(p => p.id === action.project.id ? action.project : p);
      storage.set('tf_projects', projects);
      return { ...state, projects };
    }
    case 'DELETE_PROJECT': {
      const projects = state.projects.filter(p => p.id !== action.id);
      const groups = state.groups.filter(g => g.projectId !== action.id);
      const tasks = state.tasks.filter(t => t.projectId !== action.id);
      storage.set('tf_projects', projects);
      storage.set('tf_groups', groups);
      storage.set('tf_tasks', tasks);
      return { ...state, projects, groups, tasks };
    }
    case 'ADD_GROUP': {
      const groups = [...state.groups, action.group];
      storage.set('tf_groups', groups);
      return { ...state, groups };
    }
    case 'UPDATE_GROUP': {
      const groups = state.groups.map(g => g.id === action.group.id ? action.group : g);
      storage.set('tf_groups', groups);
      return { ...state, groups };
    }
    case 'DELETE_GROUP': {
      const groups = state.groups.filter(g => g.id !== action.id);
      const tasks = state.tasks.filter(t => t.groupId !== action.id);
      storage.set('tf_groups', groups);
      storage.set('tf_tasks', tasks);
      return { ...state, groups, tasks };
    }
    case 'ADD_TASK': {
      const tasks = [...state.tasks, action.task];
      const notif = { id: generateId('n'), userId: action.task.assigneeId, type: 'task_assigned', message: `You were assigned: ${action.task.title}`, taskId: action.task.id, read: false, createdAt: new Date().toISOString() };
      const notifications = action.task.assigneeId && action.task.assigneeId !== state.currentUser?.id ? [...state.notifications, notif] : state.notifications;
      storage.set('tf_tasks', tasks);
      storage.set('tf_notifications', notifications);
      return { ...state, tasks, notifications };
    }
    case 'UPDATE_TASK': {
      const tasks = state.tasks.map(t => t.id === action.task.id ? action.task : t);
      storage.set('tf_tasks', tasks);
      return { ...state, tasks };
    }
    case 'DELETE_TASK': {
      const tasks = state.tasks.filter(t => t.id !== action.id);
      storage.set('tf_tasks', tasks);
      return { ...state, tasks };
    }
    case 'ADD_COMMENT': {
      const comments = [...state.comments, action.comment];
      storage.set('tf_comments', comments);
      return { ...state, comments };
    }
    case 'MARK_NOTIFICATION_READ': {
      const notifications = state.notifications.map(n => n.id === action.id ? { ...n, read: true } : n);
      storage.set('tf_notifications', notifications);
      return { ...state, notifications };
    }
    case 'MARK_ALL_READ': {
      const notifications = state.notifications.map(n => ({ ...n, read: true }));
      storage.set('tf_notifications', notifications);
      return { ...state, notifications };
    }
    case 'SET_PREFERENCE': {
      const preferences = { ...state.preferences, [action.key]: action.value };
      storage.set('tf_preferences', preferences);
      return { ...state, preferences };
    }
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, initState);

  const actions = {
    login: (user) => dispatch({ type: 'LOGIN', user }),
    logout: () => dispatch({ type: 'LOGOUT' }),
    addUser: (data) => { const user = { id: generateId('u'), ...data, joinedAt: new Date().toISOString().slice(0,10) }; dispatch({ type: 'ADD_USER', user }); return user; },
    updateUser: (user) => dispatch({ type: 'UPDATE_USER', user }),
    addProject: (data) => { const project = { id: generateId('p'), ...data, createdAt: new Date().toISOString().slice(0,10) }; dispatch({ type: 'ADD_PROJECT', project }); return project; },
    updateProject: (project) => dispatch({ type: 'UPDATE_PROJECT', project }),
    deleteProject: (id) => dispatch({ type: 'DELETE_PROJECT', id }),
    addGroup: (data) => { const group = { id: generateId('g'), ...data }; dispatch({ type: 'ADD_GROUP', group }); return group; },
    updateGroup: (group) => dispatch({ type: 'UPDATE_GROUP', group }),
    deleteGroup: (id) => dispatch({ type: 'DELETE_GROUP', id }),
    addTask: (data) => { const task = { id: generateId('t'), ...data, createdAt: new Date().toISOString().slice(0,10), attachments: [] }; dispatch({ type: 'ADD_TASK', task }); return task; },
    updateTask: (task) => dispatch({ type: 'UPDATE_TASK', task }),
    deleteTask: (id) => dispatch({ type: 'DELETE_TASK', id }),
    addComment: (data) => { const comment = { id: generateId('c'), ...data, createdAt: new Date().toISOString() }; dispatch({ type: 'ADD_COMMENT', comment }); return comment; },
    markNotificationRead: (id) => dispatch({ type: 'MARK_NOTIFICATION_READ', id }),
    markAllRead: () => dispatch({ type: 'MARK_ALL_READ' }),
    setPreference: (key, value) => dispatch({ type: 'SET_PREFERENCE', key, value }),
  };

  return <AppContext.Provider value={{ ...state, ...actions }}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
