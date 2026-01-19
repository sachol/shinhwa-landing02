import React from 'react';

export interface NavItem {
  label: string;
  path: string;
}

// Fix: Import React to resolve the 'React' namespace for ReactNode on line 10
export interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
}