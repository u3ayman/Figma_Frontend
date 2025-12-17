import React from 'react';
import { Package, AlertTriangle, TrendingDown, ShoppingCart, ArrowDownToLine } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';

const kpiData = [
  { label: 'Total Parts', value: '8,234', icon: Package, color: 'blue' },
  { label: 'Below Min Stock', value: '47', icon: AlertTriangle, color: 'red' },
  { label: 'Low Stock', value: '123', icon: TrendingDown, color: 'amber' },
  { label: 'Open Requisitions', value: '28', icon: ShoppingCart, color: 'purple' },
];

const criticalParts = [
  {
    partNo: 'A320-7524-002',
    description: 'Generator Control Unit',
    currentStock: 0,
    minStock: 2,
    onOrder: 2,
    eta: '2024-12-20',
    affectedAircraft: 3,
    status: 'critical',
  },
  {
    partNo: 'B737-8234-015',
    description: 'Fuel Pump Assembly',
    currentStock: 1,
    minStock: 3,
    onOrder: 4,
    eta: '2024-12-22',
    affectedAircraft: 5,
    status: 'low',
  },
  {
    partNo: 'A330-6542-008',
    description: 'Hydraulic Actuator',
    currentStock: 0,
    minStock: 1,
    onOrder: 1,
    eta: '2024-12-25',
    affectedAircraft: 2,
    status: 'critical',
  },
];

const pendingRequisitions = [
  {
    reqNumber: 'REQ-2024-0456',
    partNo: 'A320-3456-021',
    description: 'Landing Gear Bearing',
    qty: 4,
    requestedBy: 'John Smith',
    woNumber: 'WO-2024-3456',
    status: 'pending' as const,
  },
  {
    reqNumber: 'REQ-2024-0457',
    partNo: 'B737-7821-045',
    description: 'Aileron Cable Assembly',
    qty: 2,
    requestedBy: 'Mike Johnson',
    woNumber: 'WO-2024-3458',
    status: 'approved' as const,
  },
  {
    reqNumber: 'REQ-2024-0458',
    partNo: 'A330-9234-012',
    description: 'APU Starter Motor',
    qty: 1,
    requestedBy: 'Sarah Lee',
    woNumber: 'WO-2024-3460',
    status: 'progress' as const,
  },
];

const receivingQueue = [
  {
    poNumber: 'PO-2024-1234',
    vendor: 'AeroSupply Inc.',
    items: 8,
    expectedDate: '2024-12-18',
    status: 'in-transit',
  },
  {
    poNumber: 'PO-2024-1235',
    vendor: 'Aircraft Parts Ltd.',
    items: 12,
    expectedDate: '2024-12-20',
    status: 'scheduled',
  },
  {
    poNumber: 'PO-2024-1236',
    vendor: 'MRO Components',
    items: 5,
    expectedDate: '2024-12-22',
    status: 'scheduled',
  },
];

export function InventoryDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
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
                      : kpi.color === 'red'
                      ? 'bg-red-100'
                      : kpi.color === 'amber'
                      ? 'bg-amber-100'
                      : 'bg-purple-100'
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
                        : 'text-purple-600'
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
        {/* Critical Parts - 2 columns */}
        <Card className="col-span-2 p-6 border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Critical Parts Status</h3>
              <p className="text-sm text-gray-500 mt-1">Parts below minimum stock level</p>
            </div>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {criticalParts.map((part, index) => (
              <div
                key={index}
                className="p-4 border-2 border-red-200 bg-red-50/30 rounded-xl"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-gray-900">{part.partNo}</h4>
                      <Badge
                        variant={part.status === 'critical' ? 'destructive' : 'outline'}
                        className="text-xs"
                      >
                        {part.status === 'critical' ? 'CRITICAL' : 'LOW STOCK'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{part.description}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div>
                        <span className="text-gray-500">Current: </span>
                        <span className="font-semibold text-red-600">{part.currentStock}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Min: </span>
                        <span className="font-semibold">{part.minStock}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">On Order: </span>
                        <span className="font-semibold text-blue-600">{part.onOrder}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">ETA: </span>
                        <span className="font-semibold">{part.eta}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-red-700">
                    Affects {part.affectedAircraft} aircraft
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Receiving Queue */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Receiving Queue</h3>
            <p className="text-sm text-gray-500 mt-1">Incoming shipments</p>
          </div>
          <div className="space-y-3">
            {receivingQueue.map((po, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowDownToLine className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-semibold text-gray-900">{po.poNumber}</h4>
                </div>
                <p className="text-xs text-gray-600 mb-2">{po.vendor}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">{po.items} items</span>
                  <span className="font-medium text-blue-600">ETA: {po.expectedDate}</span>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            View All Shipments
          </Button>
        </Card>
      </div>

      {/* Pending Requisitions */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Pending Requisitions</h3>
            <p className="text-sm text-gray-500 mt-1">Parts requested for work orders</p>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {pendingRequisitions.map((req, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold text-gray-900">{req.reqNumber}</h4>
                <StatusPill status={req.status} size="sm" />
              </div>
              <p className="text-xs font-medium text-gray-900 mb-1">{req.partNo}</p>
              <p className="text-xs text-gray-600 mb-3">{req.description}</p>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Qty:</span>
                  <span className="font-medium">{req.qty}</span>
                </div>
                <div className="flex justify-between">
                  <span>For:</span>
                  <span className="font-medium text-blue-600">{req.woNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span>By:</span>
                  <span className="font-medium">{req.requestedBy}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
