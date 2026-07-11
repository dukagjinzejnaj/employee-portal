export interface AbsenceEntry {
  id: number;
  type: string;
  startDate: string;
  endDate: string;
  comment: string;
  createdAt: string;
}

export interface Ticket {
  id: number;
  subject: string;
  category: string;
  priority: string;
  description: string;
  createdAt: string;
}

export interface NewsPost {
  id: number;
  title: string;
  author: string;
  publishedAt: string;
  description: string;
}

export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  description: string;
}