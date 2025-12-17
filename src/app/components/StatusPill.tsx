import React from 'react';
import { cn } from '../components/ui/utils';

interface StatusPillProps {
  status: 'go' | 'aog' | 'waiting' | 'progress' | 'completed' | 'in-check' | 'overdue' | 'pending' | 'approved' | 'rejected';
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const statusConfig = {
  go: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'GO' },
  aog: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'AOG' },
  waiting: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', label: 'Waiting' },
  progress: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', label: 'In Progress' },
  completed: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'Completed' },
  'in-check': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', label: 'In Check' },
  overdue: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'Overdue' },
  pending: { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200', label: 'Pending' },
  approved: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'Approved' },
  rejected: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', label: 'Rejected' },
};

const sizeConfig = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

export function StatusPill({ status, label, size = 'md', className }: StatusPillProps) {
  const config = statusConfig[status];
  const displayLabel = label || config.label;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        config.bg,
        config.text,
        config.border,
        sizeConfig[size],
        className
      )}
    >
      {displayLabel}
    </span>
  );
}
