import { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  level: number; // 1-100
  category: 'Frontend' | 'Backend' | 'Tools' | 'Design';
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
}