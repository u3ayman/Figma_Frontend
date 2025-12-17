import React from 'react';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Calendar,
  Wrench,
  Plane,
  Package,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const kpiData = [
  { label: 'Open Work Orders', value: '47', change: '+5', trend: 'up', icon: Wrench, color: 'blue' },
  { label: 'AOG Aircraft', value: '2', change: '-1', trend: 'down', icon: AlertTriangle, color: 'red' },
  { label: 'Checks Due (30d)', value: '8', change: '+2', trend: 'up', icon: Calendar, color: 'amber' },
  { label: 'Fleet GO Rate', value: '94%', change: '+2%', trend: 'up', icon: CheckCircle2, color: 'green' },
];

const upcomingChecks = [
  {
    aircraft: 'SU-GAB',
    type: 'A320',
    check: 'A-Check',
    due: '2024-12-22',
    fh: 3845,
    fc: 2123,
    base: 'Cairo (CAI)',
    status: 'scheduled' as const,
  },
  {
    aircraft: 'SU-GDN',
    type: 'A320',
    check: 'C-Check',
    due: '2024-12-28',
    fh: 8234,
    fc: 4562,
    base: 'Cairo (CAI)',
    status: 'pending' as const,
  },
  {
    aircraft: 'SU-GCZ',
    type: 'B737',
    check: '2A-Check',
    due: '2024-12-25',
    fh: 5123,
    fc: 2876,
    base: 'Luxor (LXR)',
    status: 'scheduled' as const,
  },
  {
    aircraft: 'SU-GEP',
    type: 'A330',
    check: 'A-Check',
    due: '2025-01-05',
    fh: 4567,
    fc: 2345,
    base: 'Cairo (CAI)',
    status: 'pending' as const,
  },
];

const complianceData = [
  { name: 'AD/SB', completed: 156, pending: 4, overdue: 0 },
  { name: 'LLP', completed: 89, pending: 2, overdue: 1 },
  { name: 'Hard Time', completed: 234, pending: 8, overdue: 0 },
  { name: 'On-Condition', completed: 178, pending: 5, overdue: 0 },
];

const workloadTrend = [
  { month: 'Jul', workOrders: 142, manhours: 3245 },
  { month: 'Aug', workOrders: 156, manhours: 3567 },
  { month: 'Sep', workOrders: 148, manhours: 3423 },
  { month: 'Oct', workOrders: 167, manhours: 3789 },
  { month: 'Nov', workOrders: 159, manhours: 3645 },
  { month: 'Dec', workOrders: 173, manhours: 3912 },
];

const hangarCapacity = [
  { bay: 'Bay 1', aircraft: 'SU-GAB', check: 'A-Check', progress: 85, eta: '2d' },
  { bay: 'Bay 2', aircraft: 'SU-GDN', check: 'C-Check', progress: 42, eta: '8d' },
  { bay: 'Bay 3', aircraft: 'SU-GCZ', check: '2A-Check', progress: 68, eta: '4d' },
  { bay: 'Bay 4', aircraft: '-', check: 'Available', progress: 0, eta: '-' },
];

export function PlannerDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="p-6 border-gray-200 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{kpi.label}</p>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{kpi.value}</h3>
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-sm font-medium ${
                        kpi.trend === 'up' ? 'text-blue-600' : 'text-green-600'
                      }`}
                    >
                      {kpi.change}
                    </span>
                    <span className="text-sm text-gray-500">vs last period</span>
                  </div>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    kpi.color === 'blue'
                      ? 'bg-blue-100'
                      : kpi.color === 'red'
                      ? 'bg-red-100'
                      : kpi.color === 'amber'
                      ? 'bg-amber-100'
                      : 'bg-green-100'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      kpi.color === 'blue'
                        ? 'text-blue-600'
                        : kpi.color === 'red'
                        ? 'text-red-600'
                        : kpi.color === 'amber'
                        ? 'text-amber-600'
                        : 'text-green-600'
                    }`}
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Upcoming Checks - 2 columns */}
        <Card className="col-span-2 p-6 border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Upcoming Maintenance Checks</h3>
              <p className="text-sm text-gray-500 mt-1">Next 30 days forecast</p>
            </div>
            <Button variant="outline" size="sm">
              View Forecast
            </Button>
          </div>
          <div className="space-y-3">
            {upcomingChecks.map((check, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Plane className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="font-semibold text-gray-900">{check.aircraft}</h4>
                    <span className="text-sm text-gray-500">{check.type}</span>
                    <StatusPill
                      status={check.status === 'scheduled' ? 'progress' : 'pending'}
                      size="sm"
                    />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="font-medium">{check.check}</span>
                    <span>Due: {check.due}</span>
                    <span>FH: {check.fh.toLocaleString()}</span>
                    <span>FC: {check.fc.toLocaleString()}</span>
                    <span>{check.base}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Details
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Hangar Capacity */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Hangar Capacity</h3>
            <p className="text-sm text-gray-500 mt-1">Cairo Base - Bays Status</p>
          </div>
          <div className="space-y-4">
            {hangarCapacity.map((bay, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{bay.bay}</p>
                    <p className="text-xs text-gray-600">
                      {bay.aircraft !== '-' ? `${bay.aircraft} - ${bay.check}` : 'Available'}
                    </p>
                  </div>
                  {bay.progress > 0 && (
                    <span className="text-xs font-medium text-blue-600">ETA: {bay.eta}</span>
                  )}
                </div>
                {bay.progress > 0 ? (
                  <div className="space-y-1">
                    <Progress value={bay.progress} className="h-2" />
                    <p className="text-xs text-gray-500 text-right">{bay.progress}% complete</p>
                  </div>
                ) : (
                  <div className="h-2 bg-green-100 rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Compliance Status */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Compliance Status</h3>
            <p className="text-sm text-gray-500 mt-1">Current status by category</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={complianceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#F59E0B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="overdue" stackId="a" fill="#EF4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Workload Trend */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Workload Trend</h3>
            <p className="text-sm text-gray-500 mt-1">Last 6 months</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={workloadTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="workOrders"
                  stroke="#1E40AF"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="manhours"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
