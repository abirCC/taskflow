export const seedUsers = [
  { id: 'u1', name: 'Alex Morgan', email: 'admin@taskflow.io', password: 'admin123', role: 'admin', avatar: null, color: '#7c6ff7', joinedAt: '2024-01-10', department: 'Product', title: 'Product Manager' },
  { id: 'u2', name: 'Jordan Lee', email: 'dev@taskflow.io', password: 'dev123', role: 'developer', avatar: null, color: '#34d399', joinedAt: '2024-01-15', department: 'Engineering', title: 'Senior Developer' },
  { id: 'u3', name: 'Sam Rivera', email: 'sam@taskflow.io', password: 'sam123', role: 'developer', avatar: null, color: '#60a5fa', joinedAt: '2024-02-01', department: 'Engineering', title: 'Frontend Developer' },
  { id: 'u4', name: 'Casey Kim', email: 'casey@taskflow.io', password: 'casey123', role: 'developer', avatar: null, color: '#fb923c', joinedAt: '2024-02-10', department: 'Design', title: 'UI/UX Designer' },
  { id: 'u5', name: 'Riley Chen', email: 'riley@taskflow.io', password: 'riley123', role: 'admin', avatar: null, color: '#f87171', joinedAt: '2024-01-05', department: 'Management', title: 'CTO' },
];

export const seedProjects = [
  { id: 'p1', name: 'Website Redesign', description: 'Complete overhaul of company website with new branding', color: '#7c6ff7', icon: '🎨', status: 'active', ownerId: 'u1', memberIds: ['u1','u2','u3','u4'], createdAt: '2024-03-01', dueDate: '2024-06-30', category: 'Design' },
  { id: 'p2', name: 'Mobile App v2.0', description: 'Next major release of the mobile application', color: '#34d399', icon: '📱', status: 'active', ownerId: 'u5', memberIds: ['u1','u2','u3','u5'], createdAt: '2024-03-15', dueDate: '2024-07-15', category: 'Development' },
  { id: 'p3', name: 'API Integration', description: 'Integrate third-party APIs for payment and analytics', color: '#60a5fa', icon: '🔌', status: 'active', ownerId: 'u1', memberIds: ['u1','u2','u5'], createdAt: '2024-04-01', dueDate: '2024-05-31', category: 'Development' },
  { id: 'p4', name: 'Q2 Marketing Campaign', description: 'Digital marketing campaign for Q2 product launch', color: '#fb923c', icon: '📣', status: 'completed', ownerId: 'u5', memberIds: ['u1','u4','u5'], createdAt: '2024-02-01', dueDate: '2024-03-31', category: 'Marketing' },
];

export const seedGroups = [
  { id: 'g1', projectId: 'p1', name: 'High Priority', color: '#f87171', order: 0 },
  { id: 'g2', projectId: 'p1', name: 'In Progress', color: '#60a5fa', order: 1 },
  { id: 'g3', projectId: 'p1', name: 'Completed', color: '#34d399', order: 2 },
  { id: 'g4', projectId: 'p2', name: 'Backlog', color: '#9ca3af', order: 0 },
  { id: 'g5', projectId: 'p2', name: 'Sprint 1', color: '#7c6ff7', order: 1 },
  { id: 'g6', projectId: 'p2', name: 'Done', color: '#34d399', order: 2 },
  { id: 'g7', projectId: 'p3', name: 'Research', color: '#fb923c', order: 0 },
  { id: 'g8', projectId: 'p3', name: 'Implementation', color: '#60a5fa', order: 1 },
];

export const seedTasks = [
  { id: 't1', projectId: 'p1', groupId: 'g1', title: 'Design new homepage mockups', description: 'Create high-fidelity mockups for the new homepage layout including hero, features, and CTA sections.', assigneeId: 'u4', priority: 'high', status: 'inprogress', dueDate: '2024-05-20', createdAt: '2024-04-10', createdBy: 'u1', tags: ['design', 'ui'], attachments: [], estimatedHours: 8, loggedHours: 5 },
  { id: 't2', projectId: 'p1', groupId: 'g1', title: 'Update brand color palette', description: 'Update all brand colors based on the new style guide.', assigneeId: 'u4', priority: 'high', status: 'pending', dueDate: '2024-05-15', createdAt: '2024-04-11', createdBy: 'u1', tags: ['design', 'branding'], attachments: [], estimatedHours: 4, loggedHours: 0 },
  { id: 't3', projectId: 'p1', groupId: 'g2', title: 'Implement responsive navigation', description: 'Build the new responsive navigation component with mobile hamburger menu.', assigneeId: 'u3', priority: 'medium', status: 'inprogress', dueDate: '2024-05-25', createdAt: '2024-04-12', createdBy: 'u1', tags: ['frontend', 'react'], attachments: [], estimatedHours: 6, loggedHours: 3 },
  { id: 't4', projectId: 'p1', groupId: 'g2', title: 'Setup CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment.', assigneeId: 'u2', priority: 'medium', status: 'inprogress', dueDate: '2024-05-22', createdAt: '2024-04-13', createdBy: 'u5', tags: ['devops'], attachments: [], estimatedHours: 5, loggedHours: 4 },
  { id: 't5', projectId: 'p1', groupId: 'g3', title: 'Audit existing content', description: 'Review all current website content and identify what needs updating.', assigneeId: 'u1', priority: 'low', status: 'completed', dueDate: '2024-04-30', createdAt: '2024-04-01', createdBy: 'u1', tags: ['content'], attachments: [], estimatedHours: 3, loggedHours: 3 },
  { id: 't6', projectId: 'p2', groupId: 'g4', title: 'Define API contracts', description: 'Document all API endpoints needed for the new mobile features.', assigneeId: 'u2', priority: 'high', status: 'pending', dueDate: '2024-05-18', createdAt: '2024-04-15', createdBy: 'u5', tags: ['api', 'documentation'], attachments: [], estimatedHours: 6, loggedHours: 0 },
  { id: 't7', projectId: 'p2', groupId: 'g5', title: 'Push notification system', description: 'Implement push notifications using Firebase Cloud Messaging.', assigneeId: 'u2', priority: 'high', status: 'inprogress', dueDate: '2024-06-01', createdAt: '2024-04-16', createdBy: 'u5', tags: ['mobile', 'firebase'], attachments: [], estimatedHours: 10, loggedHours: 6 },
  { id: 't8', projectId: 'p2', groupId: 'g5', title: 'Redesign onboarding flow', description: 'New user onboarding with interactive tutorials and progress tracking.', assigneeId: 'u4', priority: 'medium', status: 'inprogress', dueDate: '2024-06-10', createdAt: '2024-04-17', createdBy: 'u5', tags: ['ux', 'mobile'], attachments: [], estimatedHours: 8, loggedHours: 2 },
  { id: 't9', projectId: 'p3', groupId: 'g7', title: 'Evaluate payment gateways', description: 'Compare Stripe, PayPal, and Razorpay for integration feasibility.', assigneeId: 'u2', priority: 'high', status: 'completed', dueDate: '2024-04-25', createdAt: '2024-04-10', createdBy: 'u1', tags: ['payments', 'research'], attachments: [], estimatedHours: 4, loggedHours: 4 },
  { id: 't10', projectId: 'p3', groupId: 'g8', title: 'Implement Stripe checkout', description: 'Full Stripe payment integration with webhook handling.', assigneeId: 'u2', priority: 'high', status: 'inprogress', dueDate: '2024-05-28', createdAt: '2024-04-20', createdBy: 'u1', tags: ['payments', 'backend'], attachments: [], estimatedHours: 12, loggedHours: 7 },
  { id: 't11', projectId: 'p3', groupId: 'g8', title: 'Analytics dashboard integration', description: 'Connect Mixpanel for user behavior analytics tracking.', assigneeId: 'u3', priority: 'medium', status: 'pending', dueDate: '2024-06-05', createdAt: '2024-04-22', createdBy: 'u1', tags: ['analytics'], attachments: [], estimatedHours: 6, loggedHours: 0 },
];

export const seedComments = [
  { id: 'c1', taskId: 't1', userId: 'u4', text: 'Working on the hero section first. Should have initial mockups by EOD.', createdAt: '2024-04-15T09:30:00Z' },
  { id: 'c2', taskId: 't1', userId: 'u1', text: 'Great! Please make sure to follow the new brand guidelines.', createdAt: '2024-04-15T10:00:00Z' },
  { id: 'c3', taskId: 't3', userId: 'u3', text: 'Nav component is 60% done. Testing on mobile breakpoints now.', createdAt: '2024-04-18T14:00:00Z' },
  { id: 'c4', taskId: 't7', userId: 'u2', text: 'FCM setup complete. Now working on notification payload handling.', createdAt: '2024-04-20T11:00:00Z' },
  { id: 'c5', taskId: 't10', userId: 'u2', text: 'Stripe SDK integrated. Webhook handler needs testing.', createdAt: '2024-04-25T16:30:00Z' },
];

export const seedNotifications = [
  { id: 'n1', userId: 'u2', type: 'task_assigned', message: 'You were assigned: Push notification system', taskId: 't7', read: false, createdAt: '2024-04-16T09:00:00Z' },
  { id: 'n2', userId: 'u3', type: 'comment', message: 'Alex commented on: Implement responsive navigation', taskId: 't3', read: false, createdAt: '2024-04-18T14:05:00Z' },
  { id: 'n3', userId: 'u4', type: 'task_assigned', message: 'You were assigned: Redesign onboarding flow', taskId: 't8', read: true, createdAt: '2024-04-17T10:00:00Z' },
  { id: 'n4', userId: 'u1', type: 'status_update', message: 'Casey completed: Audit existing content', taskId: 't5', read: false, createdAt: '2024-04-30T17:00:00Z' },
];
