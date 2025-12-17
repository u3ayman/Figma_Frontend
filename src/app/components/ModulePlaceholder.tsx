import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Feature {
  title: string;
  description: string;
}

interface ModulePlaceholderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: Feature[];
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'red' | 'pink';
  viewsUsed?: string[];
}

export function ModulePlaceholder({
  icon: Icon,
  title,
  description,
  features = [],
  color = 'blue',
  viewsUsed = [],
}: ModulePlaceholderProps) {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    pink: 'bg-pink-100 text-pink-600',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className={`w-20 h-20 rounded-3xl ${colorClasses[color]} flex items-center justify-center mx-auto`}>
          <Icon className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-600 mt-2 text-lg">{description}</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Badge variant="outline" className="text-xs">
            Part of Amosphere MRO Platform
          </Badge>
          <Badge variant="secondary" className="text-xs">
            60+ Total Screens
          </Badge>
        </div>
      </div>

      {/* Features */}
      {features.length > 0 && (
        <Card className="p-6 border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Module Features</h3>
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Database Integration */}
      {viewsUsed.length > 0 && (
        <Card className="p-6 border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Database Integration</h3>
          <p className="text-sm text-gray-600 mb-3">
            This module integrates with the following database views and tables:
          </p>
          <div className="flex flex-wrap gap-2">
            {viewsUsed.map((view, index) => (
              <Badge key={index} variant="outline" className="font-mono text-xs">
                {view}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Info Card */}
      <Card className="p-6 border-blue-200 bg-blue-50 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">About This Module</h4>
            <p className="text-sm text-blue-800">
              This is part of the comprehensive Amosphere Aviation MRO Platform with 97+ screens
              across 12 modules. The platform is designed with AMOS-inspired data density but
              modern SaaS polish, featuring role-based dashboards, workflow automation, and complete
              aviation maintenance lifecycle management.
            </p>
          </div>
        </div>
      </Card>

      {/* Navigation Hint */}
      <div className="text-center">
        <p className="text-sm text-gray-500">
          Use the sidebar to explore other modules including Work Orders, Fleet Management,
          Inventory, Tasks, and more.
        </p>
      </div>
    </div>
  );
}
