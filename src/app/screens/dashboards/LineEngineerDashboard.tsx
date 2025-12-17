import React from 'react';
import { AlertTriangle, Wrench, Clock, Package, CheckCircle2, Plus } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

const todayAssignments = [
  {
    woNumber: 'WO-2024-3456',
    aircraft: 'SU-GAB',
    type: 'A320',
    ata: '32 - Landing Gear',
    description: 'Main gear strut inspection and servicing',
    priority: 'high',
    status: 'progress' as const,
    progress: 45,
    estimatedHours: 4,
    remainingHours: 2.2,
    partsReady: true,
  },
  {
    woNumber: 'WO-2024-3457',
    aircraft: 'SU-GCZ',
    type: 'B737',
    ata: '24 - Electrical Power',
    description: 'Generator control unit replacement',
    priority: 'normal',
    status: 'pending' as const,
    progress: 0,
    estimatedHours: 3,
    remainingHours: 3,
    partsReady: true,
  },
  {
    woNumber: 'WO-2024-3458',
    aircraft: 'SU-GDN',
    type: 'A320',
    ata: '27 - Flight Controls',
    description: 'Aileron control cable tension check',
    priority: 'normal',
    status: 'pending' as const,
    progress: 0,
    estimatedHours: 2,
    remainingHours: 2,
    partsReady: false,
  },
];

const aogList = [
  {
    aircraft: 'SU-GEP',
    type: 'A330',
    defect: 'Engine 2 fuel leak detected',
    ata: '73 - Engine Fuel',
    downtime: '3h 20m',
    assignedTo: 'Tech Team A',
    status: 'progress' as const,
  },
  {
    aircraft: 'SU-GFM',
    type: 'A320',
    defect: 'APU will not start',
    ata: '49 - APU',
    downtime: '1h 45m',
    assignedTo: 'Tech Team B',
    status: 'waiting' as const,
  },
];

const pendingParts = [
  { partNo: 'A320-7524-002', description: 'Generator Control Unit', wo: 'WO-2024-3457', eta: '2h' },
  { partNo: 'B737-8234-015', description: 'Fuel Pump Assembly', wo: 'WO-2024-3459', eta: '4h' },
  { partNo: 'A330-6542-008', description: 'Hydraulic Actuator', wo: 'WO-2024-3460', eta: 'Tomorrow' },
];

const kpis = [
  { label: "Today's Tasks", value: '8', icon: Wrench, color: 'blue' },
  { label: 'In Progress', value: '3', icon: Clock, color: 'amber' },
  { label: 'Completed Today', value: '5', icon: CheckCircle2, color: 'green' },
  { label: 'Parts Waiting', value: '3', icon: Package, color: 'red' },
];

export function LineEngineerDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="p-6 border-gray-200 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{kpi.label}</p>
                  <h3 className="text-3xl font-bold text-gray-900">{kpi.value}</h3>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    kpi.color === 'blue'
                      ? 'bg-blue-100'
                      : kpi.color === 'amber'
                      ? 'bg-amber-100'
                      : kpi.color === 'green'
                      ? 'bg-green-100'
                      : 'bg-red-100'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      kpi.color === 'blue'
                        ? 'text-blue-600'
                        : kpi.color === 'amber'
                        ? 'text-amber-600'
                        : kpi.color === 'green'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="flex items-center gap-3">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Create Defect / Work Order
          </Button>
          <Button variant="outline" className="gap-2">
            <Wrench className="w-4 h-4" />
            Start Shift Report
          </Button>
          <Button variant="outline" className="gap-2">
            <Package className="w-4 h-4" />
            Request Parts
          </Button>
        </div>
      </Card>

      {/* AOG Board */}
      {aogList.length > 0 && (
        <Card className="p-6 border-red-200 bg-red-50/50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-red-900">Active AOG Aircraft</h3>
              <p className="text-sm text-red-700">Requires immediate attention</p>
            </div>
          </div>
          <div className="space-y-3">
            {aogList.map((aog, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl border border-red-200 flex items-center gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-bold text-gray-900">{aog.aircraft}</h4>
                    <span className="text-sm text-gray-600">{aog.type}</span>
                    <StatusPill status="aog" size="sm" />
                    <Badge variant="outline" className="text-xs">
                      {aog.ata}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{aog.defect}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Downtime: {aog.downtime}</span>
                    <span>Assigned: {aog.assignedTo}</span>
                    <StatusPill status={aog.status} size="sm" />
                  </div>
                </div>
                <Button size="sm">View Details</Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Main content grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Today's Assignments */}
        <Card className="col-span-2 p-6 border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Today's Assignments</h3>
              <p className="text-sm text-gray-500 mt-1">
                {todayAssignments.length} work orders assigned
              </p>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {todayAssignments.map((task, index) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-gray-900">{task.woNumber}</h4>
                      <span className="text-sm text-gray-600">
                        {task.aircraft} ({task.type})
                      </span>
                      <Badge
                        variant={task.priority === 'high' ? 'destructive' : 'outline'}
                        className="text-xs"
                      >
                        {task.priority === 'high' ? 'HIGH' : 'NORMAL'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{task.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>{task.ata}</span>
                      <span>Est: {task.estimatedHours}h</span>
                      <span>Remaining: {task.remainingHours}h</span>
                      {task.partsReady ? (
                        <span className="text-green-600 font-medium">Parts Ready</span>
                      ) : (
                        <span className="text-amber-600 font-medium">Waiting Parts</span>
                      )}
                    </div>
                  </div>
                  <StatusPill status={task.status} />
                </div>
                {task.progress > 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Pending Parts */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Pending Parts</h3>
            <p className="text-sm text-gray-500 mt-1">Requested items status</p>
          </div>
          <div className="space-y-3">
            {pendingParts.map((part, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-xl">
                <p className="text-sm font-semibold text-gray-900 mb-1">{part.partNo}</p>
                <p className="text-xs text-gray-600 mb-2">{part.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{part.wo}</span>
                  <span className="text-xs font-medium text-amber-600">ETA: {part.eta}</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            View All Requests
          </Button>
        </Card>
      </div>
    </div>
  );
}
