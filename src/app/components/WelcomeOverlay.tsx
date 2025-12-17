import React from 'react';
import { X, Plane, LayoutDashboard, Wrench, Package, BookOpen, Users } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface WelcomeOverlayProps {
  userName: string;
  userRole: string;
  onClose: () => void;
}

export function WelcomeOverlay({ userName, userRole, onClose }: WelcomeOverlayProps) {
  const features = [
    {
      icon: LayoutDashboard,
      title: 'Role-Based Dashboard',
      description: 'Customized dashboard showing your most important KPIs and tasks',
    },
    {
      icon: Wrench,
      title: 'Work Order Management',
      description: 'Complete WO lifecycle from creation to closeout with digital sign-off',
    },
    {
      icon: Plane,
      title: 'Fleet Tracking',
      description: 'Real-time aircraft status, utilization, and maintenance forecasting',
    },
    {
      icon: Package,
      title: 'Inventory Control',
      description: 'Parts tracking, requisitions, and stock level alerts',
    },
    {
      icon: BookOpen,
      title: 'Task Library',
      description: 'Engineering task catalog with BOM, zones, and effectivity',
    },
    {
      icon: Users,
      title: 'Workflow & Approvals',
      description: 'Automated approval chains and workflow management',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <Card className="max-w-4xl w-full bg-white border-gray-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome to Amosphere</h1>
              <p className="text-blue-100 mt-1">Aviation MRO Platform v2.4.1</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-lg">
              Hello, <strong>{userName}</strong>
            </p>
            <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
              {userRole}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              You've been logged in successfully
            </h2>
            <p className="text-gray-600">
              Your role has been automatically detected and you've been redirected to your
              personalized dashboard. Here's what you can do with Amosphere:
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Quick Tips */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">Quick Tips:</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• Use the <strong>global search</strong> in the top bar to find aircraft, work orders, or parts</li>
              <li>• Click on any row in a table to see a <strong>quick preview</strong> in the detail drawer</li>
              <li>• Navigate using the <strong>sidebar menu</strong> to explore all 12 modules</li>
              <li>• Your notification bell will alert you to AOG situations and pending approvals</li>
              <li>• This is a <strong>demonstration platform</strong> with 97 screens across the complete MRO lifecycle</li>
            </ul>
          </div>

          {/* Database Info */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">System Integration:</h3>
            <p className="text-sm text-gray-600">
              Amosphere is designed to integrate with <strong>129 database tables</strong> and{' '}
              <strong>13 views</strong> powering dashboards, KPIs, workflow automation, and
              comprehensive audit trails for aviation maintenance operations.
            </p>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              You can explore all modules using the sidebar navigation
            </p>
            <Button onClick={onClose} size="lg" className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
