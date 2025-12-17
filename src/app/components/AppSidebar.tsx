import React from 'react';
import {
  LayoutDashboard,
  Wrench,
  BookOpen,
  CalendarClock,
  Plane,
  Package,
  ShoppingCart,
  TrendingUp,
  ShieldCheck,
  GitBranch,
  Settings,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { cn } from './ui/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: '/dashboard',
  },
  {
    id: 'work-orders',
    label: 'Work Orders',
    icon: <Wrench className="w-5 h-5" />,
    children: [
      { id: 'wo-list', label: 'All Work Orders', icon: null, href: '/work-orders' },
      { id: 'wo-create', label: 'Create WO', icon: null, href: '/work-orders/create' },
      { id: 'wo-aog', label: 'AOG Board', icon: null, href: '/work-orders/aog' },
    ],
  },
  {
    id: 'tasks',
    label: 'Task Library',
    icon: <BookOpen className="w-5 h-5" />,
    children: [
      { id: 'task-catalog', label: 'Task Catalog', icon: null, href: '/tasks' },
      { id: 'task-create', label: 'Create Task', icon: null, href: '/tasks/create' },
      { id: 'task-categories', label: 'Categories', icon: null, href: '/tasks/categories' },
    ],
  },
  {
    id: 'planning',
    label: 'Planning & Forecast',
    icon: <CalendarClock className="w-5 h-5" />,
    children: [
      { id: 'forecast', label: 'Maintenance Forecast', icon: null, href: '/planning/forecast' },
      { id: 'capacity', label: 'Capacity Planning', icon: null, href: '/planning/capacity' },
      { id: 'compliance', label: 'Compliance Status', icon: null, href: '/planning/compliance' },
    ],
  },
  {
    id: 'fleet',
    label: 'Fleet & Assets',
    icon: <Plane className="w-5 h-5" />,
    children: [
      { id: 'fleet-list', label: 'Fleet List', icon: null, href: '/fleet' },
      { id: 'components', label: 'Components', icon: null, href: '/fleet/components' },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: <Package className="w-5 h-5" />,
    children: [
      { id: 'inv-dashboard', label: 'Inventory Dashboard', icon: null, href: '/inventory' },
      { id: 'parts-master', label: 'Parts Master', icon: null, href: '/inventory/parts' },
      { id: 'stock-moves', label: 'Stock Movements', icon: null, href: '/inventory/movements' },
    ],
  },
  {
    id: 'purchasing',
    label: 'Purchasing',
    icon: <ShoppingCart className="w-5 h-5" />,
    children: [
      { id: 'pr-list', label: 'Purchase Requests', icon: null, href: '/purchasing/requests' },
      { id: 'po-list', label: 'Purchase Orders', icon: null, href: '/purchasing/orders' },
      { id: 'vendors', label: 'Vendors', icon: null, href: '/purchasing/vendors' },
    ],
  },
  {
    id: 'reliability',
    label: 'Reliability',
    icon: <TrendingUp className="w-5 h-5" />,
    children: [
      { id: 'tech-delay', label: 'Tech Delays', icon: null, href: '/reliability/delays' },
      { id: 'repeat-defects', label: 'Repeat Defects', icon: null, href: '/reliability/defects' },
      { id: 'reports', label: 'Reports', icon: null, href: '/reliability/reports' },
    ],
  },
  {
    id: 'quality',
    label: 'Quality & Safety',
    icon: <ShieldCheck className="w-5 h-5" />,
    children: [
      { id: 'qa-audits', label: 'QA Audits', icon: null, href: '/quality/audits' },
      { id: 'findings', label: 'Findings', icon: null, href: '/quality/findings' },
      { id: 'safety', label: 'Safety Reports', icon: null, href: '/quality/safety' },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow Center',
    icon: <GitBranch className="w-5 h-5" />,
    children: [
      { id: 'approvals', label: 'Pending Approvals', icon: null, href: '/workflow/approvals' },
      { id: 'workflows', label: 'Workflow Definitions', icon: null, href: '/workflow/definitions' },
    ],
  },
  {
    id: 'admin',
    label: 'Administration',
    icon: <Settings className="w-5 h-5" />,
    children: [
      { id: 'users', label: 'Users', icon: null, href: '/admin/users' },
      { id: 'roles', label: 'Roles & Permissions', icon: null, href: '/admin/roles' },
      { id: 'audit-log', label: 'Audit Logs', icon: null, href: '/admin/audit' },
      { id: 'settings', label: 'System Settings', icon: null, href: '/admin/settings' },
    ],
  },
];

interface AppSidebarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export function AppSidebar({ currentPath = '/dashboard', onNavigate }: AppSidebarProps) {
  const [openSections, setOpenSections] = React.useState<Set<string>>(new Set(['dashboard']));

  const toggleSection = (id: string) => {
    const newOpen = new Set(openSections);
    if (newOpen.has(id)) {
      newOpen.delete(id);
    } else {
      newOpen.add(id);
    }
    setOpenSections(newOpen);
  };

  const handleNavigate = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <Plane className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Amosphere</h1>
            <p className="text-xs text-gray-500">Aviation MRO</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navigation.map((item) => {
          if (item.children) {
            return (
              <Collapsible
                key={item.id}
                open={openSections.has(item.id)}
                onOpenChange={() => toggleSection(item.id)}
              >
                <CollapsibleTrigger className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors text-gray-700 hover:text-gray-900">
                  {item.icon}
                  <span className="flex-1 text-left text-sm">{item.label}</span>
                  {openSections.has(item.id) ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-1">
                  <div className="pl-11 space-y-1">
                    {item.children.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => child.href && handleNavigate(child.href)}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                          currentPath === child.href
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        )}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => item.href && handleNavigate(item.href)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors text-sm',
                currentPath === item.href
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 space-y-1">
          <p>Version 2.4.1</p>
          <p>UTC+00:00</p>
        </div>
      </div>
    </div>
  );
}
