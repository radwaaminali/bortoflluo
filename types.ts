
import React from 'react';

export interface Step {
  id: number;
  title: string;
  content: string[];
  icon: string;
  isPositive?: boolean;
  proTip?: string;
  commonMistake?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}

export interface PortfolioTemplate {
  id: number;
  name: string;
  description: string;
  structure: string[];
  bestFor: string;
  vibe: string;
  icon: string;
}
