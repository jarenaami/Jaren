export type AnnouncementType = "urgent" | "general";

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: AnnouncementType;
  pinned: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
}

export interface DownloadFile {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
}

export interface ContentStore {
  announcements: Announcement[];
  news: NewsArticle[];
  events: EventItem[];
  staff: StaffMember[];
  downloads: DownloadFile[];
}

