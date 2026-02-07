import { ReactNode } from "react";

export interface ServiceType {
  id: string;
  title: string;
  description: string;
  type: 'web' | 'pwa' | 'ecom';
}

export interface DemoProject {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  accentColor: 'cyan' | 'purple' | 'pink';
  url: string;
}

export interface WrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}