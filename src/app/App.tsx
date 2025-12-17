import React, { useState } from 'react';
import { AppSidebar } from './components/AppSidebar';
import { AppTopbar } from './components/AppTopbar';
import { ModulePlaceholder } from './components/ModulePlaceholder';
import { WelcomeOverlay } from './components/WelcomeOverlay';
import {
  CalendarClock,
  ShoppingCart,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

// Auth screens
import { LoginScreen } from './screens/auth/LoginScreen';

// Dashboard screens
import { PlannerDashboard } from './screens/dashboards/PlannerDashboard';
import { LineEngineerDashboard } from './screens/dashboards/LineEngineerDashboard';

// Work Orders
import { WorkOrderList } from './screens/work-orders/WorkOrderList';

// Fleet
import { FleetList } from './screens/fleet/FleetList';

// Tasks
import { TaskCatalog } from './screens/tasks/TaskCatalog';

// Inventory
import { InventoryDashboard } from './screens/inventory/InventoryDashboard';

// Workflow
import { PendingApprovals } from './screens/workflow/PendingApprovals';

// Admin
import { UserManagement } from './screens/admin/UserManagement';

type UserRole = 'planner' | 'line-engineer' | 'base-maintenance' | 'stores' | 'reliability-qa' | 'admin';

interface User {
  name: string;
  role: UserRole;
  roleLabel: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPath, setCurrentPath] = useState('/dashboard');
  const [showWelcome, setShowWelcome] = useState(false);

  // Handle login - backend would detect role and set it
  const handleLogin = (email: string, password: string) => {
    // Simulate backend role detection based on email
    let detectedRole: UserRole = 'planner';
    let roleLabel = 'Planner';
    let userName = 'John Smith';

    if (email.includes('engineer')) {
      detectedRole = 'line-engineer';
      roleLabel = 'Line Engineer';
      userName = 'Sarah Lee';
    } else if (email.includes('base')) {
      detectedRole = 'base-maintenance';
      roleLabel = 'Base Maintenance';
      userName = 'Mike Johnson';
    } else if (email.includes('stores')) {
      detectedRole = 'stores';
      roleLabel = 'Stores Manager';
      userName = 'Lisa Anderson';
    } else if (email.includes('admin')) {
      detectedRole = 'admin';
      roleLabel = 'Administrator';
      userName = 'David Chen';
    }

    setCurrentUser({ name: userName, role: detectedRole, roleLabel });
    setIsLoggedIn(true);
    setCurrentPath('/dashboard');
    setShowWelcome(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPath('/dashboard');
  };

  const handleForgotPassword = () => {
    alert('Forgot password flow would be shown here');
  };

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleProfileClick = () => {
    alert('Profile settings would be shown here');
  };

  // Render login screen
  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} onForgotPassword={handleForgotPassword} />;
  }

  // Get page title based on current path
  const getPageTitle = () => {
    if (currentPath === '/dashboard') return 'Dashboard';
    if (currentPath === '/work-orders') return 'Work Orders';
    if (currentPath === '/work-orders/aog') return 'AOG Board';
    if (currentPath === '/tasks') return 'Task Library';
    if (currentPath === '/fleet') return 'Fleet Management';
    if (currentPath === '/inventory') return 'Inventory Dashboard';
    if (currentPath === '/workflow/approvals') return 'Pending Approvals';
    if (currentPath === '/admin/users') return 'User Management';
    return 'Dashboard';
  };

  // Render current screen based on path
  const renderScreen = () => {
    // Dashboard - render role-specific dashboard
    if (currentPath === '/dashboard') {
      if (currentUser?.role === 'line-engineer') {
        return <LineEngineerDashboard />;
      }
      // Default to planner dashboard for all other roles
      return <PlannerDashboard />;
    }

    // Work Orders
    if (currentPath === '/work-orders' || currentPath === '/work-orders/create' || currentPath === '/work-orders/aog') {
      return <WorkOrderList />;
    }

    // Fleet
    if (currentPath === '/fleet' || currentPath === '/fleet/components') {
      return <FleetList />;
    }

    // Tasks
    if (currentPath === '/tasks' || currentPath === '/tasks/create' || currentPath === '/tasks/categories') {
      return <TaskCatalog />;
    }

    // Inventory
    if (currentPath === '/inventory' || currentPath === '/inventory/parts' || currentPath === '/inventory/movements') {
      return <InventoryDashboard />;
    }

    // Workflow
    if (currentPath === '/workflow/approvals' || currentPath === '/workflow/definitions') {
      return <PendingApprovals />;
    }

    // Admin
    if (currentPath === '/admin/users' || currentPath === '/admin/roles' || currentPath === '/admin/audit' || currentPath === '/admin/settings') {
      return <UserManagement />;
    }

    // Planning & Forecast
    if (currentPath.startsWith('/planning')) {
      return (
        <ModulePlaceholder
          icon={CalendarClock}
          title="Planning & Forecast Module"
          description="Maintenance forecasting, capacity planning, and compliance tracking"
          color="blue"
          features={[
            {
              title: 'Maintenance Forecast',
              description: 'Timeline and table view of upcoming checks powered by v_maintenance_forecast',
            },
            {
              title: 'Gantt / Capacity Planning',
              description: 'Interactive scheduling with hangar bay allocation and resource management',
            },
            {
              title: 'Compliance Status',
              description: 'AD/SB compliance, LLP tracking, and hard-time monitoring',
            },
            {
              title: 'What-if Scenarios',
              description: 'Adjust utilization rates and see forecast impacts',
            },
          ]}
          viewsUsed={['v_maintenance_forecast', 'v_compliance_status']}
        />
      );
    }

    // Purchasing
    if (currentPath.startsWith('/purchasing')) {
      return (
        <ModulePlaceholder
          icon={ShoppingCart}
          title="Purchasing Module"
          description="Purchase requests, orders, vendor management, and approval workflows"
          color="purple"
          features={[
            {
              title: 'Purchase Requests',
              description: 'Create and manage purchase requests with approval workflows',
            },
            {
              title: 'Purchase Orders',
              description: 'Track POs from creation to receiving with vendor integration',
            },
            {
              title: 'Vendor Management',
              description: 'Maintain vendor database with performance ratings',
            },
            {
              title: 'Workflow Integration',
              description: 'Automated approval chains using workflow_instances',
            },
          ]}
          viewsUsed={['workflow_instances', 'workflow_definitions']}
        />
      );
    }

    // Reliability
    if (currentPath.startsWith('/reliability')) {
      return (
        <ModulePlaceholder
          icon={TrendingUp}
          title="Reliability Module"
          description="Technical delays, repeat defects, MTBUR tracking, and reliability reporting"
          color="green"
          features={[
            {
              title: 'Tech Delay Trends',
              description: 'Analysis by ATA chapter with trend visualization',
            },
            {
              title: 'Repeat Defects Board',
              description: 'Identify and track recurring maintenance issues',
            },
            {
              title: 'MTBUR Analysis',
              description: 'Mean Time Between Unscheduled Removals by component',
            },
            {
              title: 'Report Builder',
              description: 'Custom reliability reports with filters and exports',
            },
          ]}
          viewsUsed={['v_component_status', 'system_audit_log']}
        />
      );
    }

    // Quality
    if (currentPath.startsWith('/quality')) {
      return (
        <ModulePlaceholder
          icon={ShieldCheck}
          title="Quality & Safety Module"
          description="QA audits, findings tracking, safety reports, and compliance management"
          color="amber"
          features={[
            {
              title: 'QA Audits',
              description: 'Schedule and conduct quality audits with checklist items',
            },
            {
              title: 'Findings Tracker',
              description: 'Track findings by severity with corrective action plans',
            },
            {
              title: 'Safety Reports',
              description: 'Incident, near-miss, and hazard reporting',
            },
            {
              title: 'Audit Logs',
              description: 'Comprehensive system audit trail for compliance',
            },
          ]}
          viewsUsed={['qa_audits', 'system_audit_log', 'preclusion_audit_log']}
        />
      );
    }

    // Default fallback
    return <PlannerDashboard />;
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Welcome Overlay */}
      {showWelcome && currentUser && (
        <WelcomeOverlay
          userName={currentUser.name}
          userRole={currentUser.roleLabel}
          onClose={() => setShowWelcome(false)}
        />
      )}

      {/* Sidebar */}
      <AppSidebar currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <AppTopbar
          title={getPageTitle()}
          showFilters={currentPath !== '/admin/users'}
          userRole={currentUser?.roleLabel}
          userName={currentUser?.name}
          onProfileClick={handleProfileClick}
          onLogout={handleLogout}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">{renderScreen()}</div>
        </main>
      </div>
    </div>
  );
}