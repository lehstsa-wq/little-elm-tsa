
export interface Officer {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'Meeting' | 'Competition' | 'Social' | 'Fundraiser';
  isInternal?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  imageUrl: string;
  studentNames: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string; // Or file path
  type: 'PDF' | 'DOC' | 'LINK' | 'VIDEO';
  category: 'Competition' | 'Webmaster' | 'Leadership' | 'Forms' | 'Officer';
  accessLevel: 'member' | 'officer';
  description: string;
  dateAdded: string;
}

// Auth & Portal Types
export type UserRole = 'guest' | 'member' | 'officer' | 'advisor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  grade?: string;
  avatar?: string;
  status?: 'active' | 'pending' | 'suspended';
  joinDate?: string;
  interests?: string[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  type: 'Meeting' | 'Competition' | 'Deadline' | 'Fundraiser' | 'General';
  isPinned?: boolean;
  visibility?: 'public' | 'officer';
}

export interface OfficerNote {
  id: string;
  title: string;
  content: string;
  lastUpdated: string;
  category: 'Handoff' | 'Procedure' | 'Meeting';
}

export interface InternalDeadline {
  id: string;
  title: string;
  date: string;
  status: 'Pending' | 'Completed' | 'Overdue';
  assignedTo?: string;
}
