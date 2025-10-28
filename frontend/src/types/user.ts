export interface User {
  id: string;
  name: string;
  email: string;
  company?: string;
  avatar?: string;
  joinDate: string;
  preferences: {
    notifications: boolean;
    newsletter: boolean;
    theme: 'light' | 'dark';
  };
}

export interface Project {
  id: string;
  title: string;
  service: string;
  status: 'pending' | 'in-progress' | 'completed' | 'on-hold';
  createdAt: string;
  updatedAt: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  progress: number;
}

export interface Activity {
  id: string;
  type: 'project_created' | 'project_updated' | 'message_received' | 'quote_received';
  title: string;
  description: string;
  timestamp: string;
  projectId?: string;
}