import React from 'react';
import { Plus, Shield, Lock, UserCheck, UserX } from 'lucide-react';
import { DataTable, Column } from '../../components/DataTable';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Card } from '../../components/ui/card';

interface User {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: string;
  base: string;
  department: string;
  status: 'go' | 'pending' | 'aog';
  lastLogin: string;
  mfaEnabled: boolean;
  createdDate: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    employeeId: 'EMP-1001',
    name: 'John Smith',
    email: 'john.smith@airline.com',
    role: 'Planner',
    base: 'Cairo (CAI)',
    department: 'Planning',
    status: 'go',
    lastLogin: '2024-12-16 14:30',
    mfaEnabled: true,
    createdDate: '2023-05-12',
  },
  {
    id: '2',
    employeeId: 'EMP-1002',
    name: 'Sarah Lee',
    email: 'sarah.lee@airline.com',
    role: 'Line Engineer',
    base: 'Cairo (CAI)',
    department: 'Line Maintenance',
    status: 'go',
    lastLogin: '2024-12-16 16:45',
    mfaEnabled: true,
    createdDate: '2023-06-20',
  },
  {
    id: '3',
    employeeId: 'EMP-1003',
    name: 'Mike Johnson',
    email: 'mike.johnson@airline.com',
    role: 'Base Maintenance',
    base: 'Luxor (LXR)',
    department: 'Base Maintenance',
    status: 'go',
    lastLogin: '2024-12-16 15:20',
    mfaEnabled: false,
    createdDate: '2023-08-15',
  },
  {
    id: '4',
    employeeId: 'EMP-1004',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@airline.com',
    role: 'Stores Manager',
    base: 'Cairo (CAI)',
    department: 'Inventory',
    status: 'go',
    lastLogin: '2024-12-16 13:10',
    mfaEnabled: true,
    createdDate: '2023-04-03',
  },
  {
    id: '5',
    employeeId: 'EMP-1005',
    name: 'David Chen',
    email: 'david.chen@airline.com',
    role: 'Administrator',
    base: 'Cairo (CAI)',
    department: 'IT / Administration',
    status: 'go',
    lastLogin: '2024-12-16 17:00',
    mfaEnabled: true,
    createdDate: '2023-01-10',
  },
  {
    id: '6',
    employeeId: 'EMP-1006',
    name: 'Emma Wilson',
    email: 'emma.wilson@airline.com',
    role: 'QA Inspector',
    base: 'Sharm (SSH)',
    department: 'Quality & Safety',
    status: 'pending',
    lastLogin: 'Never',
    mfaEnabled: false,
    createdDate: '2024-12-15',
  },
];

const roleStats = [
  { role: 'Administrator', count: 3, color: 'red' },
  { role: 'Planner', count: 8, color: 'blue' },
  { role: 'Line Engineer', count: 24, color: 'green' },
  { role: 'Base Maintenance', count: 18, color: 'purple' },
  { role: 'Stores Manager', count: 6, color: 'amber' },
  { role: 'QA Inspector', count: 5, color: 'pink' },
];

const stats = [
  { label: 'Total Users', value: '64', icon: UserCheck, color: 'blue' },
  { label: 'Active Today', value: '52', icon: UserCheck, color: 'green' },
  { label: 'Pending Activation', value: '3', icon: UserX, color: 'amber' },
  { label: 'MFA Enabled', value: '89%', icon: Shield, color: 'purple' },
];

export function UserManagement() {
  const columns: Column<User>[] = [
    {
      key: 'user',
      header: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarFallback className="bg-blue-100 text-blue-700 text-sm">
              {row.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-gray-900">{row.name}</p>
            <p className="text-xs text-gray-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'employeeId',
      header: 'Employee ID',
      sortable: true,
      render: (row) => <span className="font-mono text-sm text-gray-700">{row.employeeId}</span>,
    },
    {
      key: 'role',
      header: 'Role',
      sortable: true,
      render: (row) => (
        <Badge variant="outline" className="text-xs">
          {row.role}
        </Badge>
      ),
    },
    {
      key: 'base',
      header: 'Base',
      render: (row) => <span className="text-sm text-gray-700">{row.base}</span>,
    },
    {
      key: 'department',
      header: 'Department',
      render: (row) => <span className="text-sm text-gray-700">{row.department}</span>,
    },
    {
      key: 'mfaEnabled',
      header: 'MFA',
      render: (row) =>
        row.mfaEnabled ? (
          <div className="flex items-center gap-1 text-green-600">
            <Shield className="w-4 h-4" />
            <span className="text-xs font-medium">Enabled</span>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-gray-400">
            <Lock className="w-4 h-4" />
            <span className="text-xs">Disabled</span>
          </div>
        ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (row) => (
        <StatusPill
          status={row.status}
          label={row.status === 'go' ? 'Active' : 'Pending'}
          size="sm"
        />
      ),
    },
    {
      key: 'lastLogin',
      header: 'Last Login',
      sortable: true,
      render: (row) => <span className="text-sm text-gray-600">{row.lastLogin}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600 mt-1">{mockUsers.length} total users</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Shield className="w-4 h-4" />
            Manage Roles
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 border-gray-200 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.color === 'blue'
                      ? 'bg-blue-100'
                      : stat.color === 'green'
                      ? 'bg-green-100'
                      : stat.color === 'amber'
                      ? 'bg-amber-100'
                      : 'bg-purple-100'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      stat.color === 'blue'
                        ? 'text-blue-600'
                        : stat.color === 'green'
                        ? 'text-green-600'
                        : stat.color === 'amber'
                        ? 'text-amber-600'
                        : 'text-purple-600'
                    }`}
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Role Distribution */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">Users by Role</h3>
          <p className="text-sm text-gray-500 mt-1">Distribution across system roles</p>
        </div>
        <div className="grid grid-cols-6 gap-4">
          {roleStats.map((role, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
              <h4 className="text-2xl font-bold text-gray-900 mb-1">{role.count}</h4>
              <p className="text-sm text-gray-600">{role.role}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Users Table */}
      <DataTable columns={columns} data={mockUsers} rowKey={(row) => row.id} />
    </div>
  );
}
