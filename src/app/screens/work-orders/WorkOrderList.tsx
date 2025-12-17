import React, { useState } from 'react';
import { Plus, Filter, Download, MoreVertical, Eye, Edit, Copy } from 'lucide-react';
import { DataTable, Column } from '../../components/DataTable';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../../components/ui/sheet';

interface WorkOrder {
  id: string;
  woNumber: string;
  aircraft: string;
  type: string;
  ata: string;
  description: string;
  priority: 'critical' | 'high' | 'normal' | 'low';
  status: 'go' | 'aog' | 'progress' | 'waiting' | 'completed';
  assignedTo: string;
  dueDate: string;
  createdDate: string;
  estimatedHours: number;
}

const mockWorkOrders: WorkOrder[] = [
  {
    id: '1',
    woNumber: 'WO-2024-3456',
    aircraft: 'SU-GAB',
    type: 'A320',
    ata: '32',
    description: 'Main gear strut inspection and servicing',
    priority: 'high',
    status: 'progress',
    assignedTo: 'John Smith',
    dueDate: '2024-12-20',
    createdDate: '2024-12-15',
    estimatedHours: 4,
  },
  {
    id: '2',
    woNumber: 'WO-2024-3457',
    aircraft: 'SU-GEP',
    type: 'A330',
    ata: '73',
    description: 'Engine 2 fuel leak repair',
    priority: 'critical',
    status: 'aog',
    assignedTo: 'Tech Team A',
    dueDate: '2024-12-18',
    createdDate: '2024-12-16',
    estimatedHours: 8,
  },
  {
    id: '3',
    woNumber: 'WO-2024-3458',
    aircraft: 'SU-GCZ',
    type: 'B737',
    ata: '24',
    description: 'Generator control unit replacement',
    priority: 'normal',
    status: 'waiting',
    assignedTo: 'Mike Johnson',
    dueDate: '2024-12-22',
    createdDate: '2024-12-16',
    estimatedHours: 3,
  },
  {
    id: '4',
    woNumber: 'WO-2024-3459',
    aircraft: 'SU-GDN',
    type: 'A320',
    ata: '27',
    description: 'Aileron control cable tension check',
    priority: 'normal',
    status: 'completed',
    assignedTo: 'Sarah Lee',
    dueDate: '2024-12-17',
    createdDate: '2024-12-14',
    estimatedHours: 2,
  },
  {
    id: '5',
    woNumber: 'WO-2024-3460',
    aircraft: 'SU-GFM',
    type: 'A320',
    ata: '49',
    description: 'APU starter motor replacement',
    priority: 'high',
    status: 'progress',
    assignedTo: 'Tech Team B',
    dueDate: '2024-12-19',
    createdDate: '2024-12-16',
    estimatedHours: 6,
  },
];

export function WorkOrderList() {
  const [selectedWO, setSelectedWO] = useState<WorkOrder | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleRowClick = (wo: WorkOrder) => {
    setSelectedWO(wo);
    setDrawerOpen(true);
  };

  const columns: Column<WorkOrder>[] = [
    {
      key: 'woNumber',
      header: 'WO Number',
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-blue-600">{row.woNumber}</span>
      ),
    },
    {
      key: 'aircraft',
      header: 'Aircraft',
      sortable: true,
      render: (row) => (
        <div>
          <div className="font-medium text-gray-900">{row.aircraft}</div>
          <div className="text-xs text-gray-500">{row.type}</div>
        </div>
      ),
    },
    {
      key: 'ata',
      header: 'ATA',
      render: (row) => (
        <Badge variant="outline" className="text-xs">
          {row.ata}
        </Badge>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      width: 'min-w-80',
      render: (row) => <span className="text-gray-700">{row.description}</span>,
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (row) => (
        <Badge
          variant={
            row.priority === 'critical' || row.priority === 'high' ? 'destructive' : 'outline'
          }
          className="text-xs"
        >
          {row.priority.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (row) => <StatusPill status={row.status} size="sm" />,
    },
    {
      key: 'assignedTo',
      header: 'Assigned To',
      render: (row) => <span className="text-gray-700">{row.assignedTo}</span>,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      sortable: true,
      render: (row) => <span className="text-gray-700">{row.dueDate}</span>,
    },
    {
      key: 'actions',
      header: '',
      render: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="gap-2">
              <Eye className="w-4 h-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <Copy className="w-4 h-4" />
              Duplicate
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Work Orders</h2>
          <p className="text-gray-600 mt-1">{mockWorkOrders.length} total work orders</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Advanced Filters
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Create Work Order
          </Button>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <Button variant="outline" size="sm" className="bg-white">
          All ({mockWorkOrders.length})
        </Button>
        <Button variant="outline" size="sm">
          AOG (1)
        </Button>
        <Button variant="outline" size="sm">
          In Progress (2)
        </Button>
        <Button variant="outline" size="sm">
          Waiting (1)
        </Button>
        <Button variant="outline" size="sm">
          Completed (1)
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={mockWorkOrders}
        rowKey={(row) => row.id}
        onRowClick={handleRowClick}
      />

      {/* Detail Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-[600px] sm:max-w-[600px]">
          {selectedWO && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-3">
                  <span>{selectedWO.woNumber}</span>
                  <StatusPill status={selectedWO.status} />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Aircraft</h4>
                  <p className="text-gray-900">
                    {selectedWO.aircraft} ({selectedWO.type})
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Description</h4>
                  <p className="text-gray-900">{selectedWO.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">ATA Chapter</h4>
                    <Badge variant="outline">{selectedWO.ata}</Badge>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Priority</h4>
                    <Badge
                      variant={
                        selectedWO.priority === 'critical' || selectedWO.priority === 'high'
                          ? 'destructive'
                          : 'outline'
                      }
                    >
                      {selectedWO.priority.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Assigned To</h4>
                    <p className="text-gray-900">{selectedWO.assignedTo}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Estimated Hours</h4>
                    <p className="text-gray-900">{selectedWO.estimatedHours}h</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Created Date</h4>
                    <p className="text-gray-900">{selectedWO.createdDate}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Due Date</h4>
                    <p className="text-gray-900">{selectedWO.dueDate}</p>
                  </div>
                </div>
                <div className="pt-6 flex gap-3">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                    View Full Details
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Edit
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
