import type { ReactNode } from 'react';

export interface StatisticCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  navigateTo?: string;
  linkText?: string;
  variant?: 'primary' | 'success' | 'warning';
}