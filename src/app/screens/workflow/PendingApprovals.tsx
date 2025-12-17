import React from 'react';
import { Clock, CheckCircle2, XCircle, AlertCircle, FileText, User } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';

interface ApprovalItem {
  id: string;
  workflowType: string;
  instanceNumber: string;
  title: string;
  initiator: string;
  submittedDate: string;
  currentStep: string;
  priority: 'high' | 'normal' | 'low';
  daysWaiting: number;
  relatedTo?: string;
  details: string;
}

const pendingApprovals: ApprovalItem[] = [
  {
    id: '1',
    workflowType: 'Work Order Approval',
    instanceNumber: 'WF-2024-0234',
    title: 'Engine 2 Fuel Leak Repair - Critical AOG',
    initiator: 'John Smith',
    submittedDate: '2024-12-16',
    currentStep: 'Manager Approval',
    priority: 'high',
    daysWaiting: 0,
    relatedTo: 'WO-2024-3457',
    details: 'Requires immediate approval for AOG aircraft SU-GEP. Estimated cost: $45,000',
  },
  {
    id: '2',
    workflowType: 'Purchase Order',
    instanceNumber: 'WF-2024-0235',
    title: 'Landing Gear Components - Bulk Order',
    initiator: 'Sarah Lee',
    submittedDate: '2024-12-15',
    currentStep: 'Finance Approval',
    priority: 'normal',
    daysWaiting: 1,
    relatedTo: 'PO-2024-1240',
    details: 'Procurement of 24 landing gear bearings for scheduled maintenance. Total: $128,500',
  },
  {
    id: '3',
    workflowType: 'Engineering Change',
    instanceNumber: 'WF-2024-0236',
    title: 'Modification to Cabin Safety Equipment',
    initiator: 'Mike Johnson',
    submittedDate: '2024-12-14',
    currentStep: 'Engineering Review',
    priority: 'normal',
    daysWaiting: 2,
    details: 'Update to emergency lighting system per AD 2024-23-45. Affects all A320 fleet.',
  },
  {
    id: '4',
    workflowType: 'MEL Extension',
    instanceNumber: 'WF-2024-0237',
    title: 'APU Extension Request - SU-GCZ',
    initiator: 'Tech Team A',
    submittedDate: '2024-12-13',
    currentStep: 'Chief Engineer Approval',
    priority: 'high',
    daysWaiting: 3,
    relatedTo: 'MEL-2024-089',
    details: 'Request extension for APU MEL item. Parts ETA delayed by 5 days.',
  },
];

const recentActions = [
  {
    workflow: 'WF-2024-0233',
    title: 'Generator Replacement Approval',
    action: 'approved',
    by: 'David Chen',
    date: '2024-12-16 14:30',
  },
  {
    workflow: 'WF-2024-0232',
    title: 'Training Course Purchase',
    action: 'rejected',
    by: 'Lisa Anderson',
    date: '2024-12-16 11:15',
  },
  {
    workflow: 'WF-2024-0231',
    title: 'Tool Calibration Service',
    action: 'approved',
    by: 'Robert Kim',
    date: '2024-12-16 09:45',
  },
];

const stats = [
  { label: 'Pending My Action', value: '4', icon: Clock, color: 'amber' },
  { label: 'Approved Today', value: '7', icon: CheckCircle2, color: 'green' },
  { label: 'Rejected Today', value: '1', icon: XCircle, color: 'red' },
  { label: 'Overdue', value: '2', icon: AlertCircle, color: 'red' },
];

export function PendingApprovals() {
  return (
    <div className="space-y-6">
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
                    stat.color === 'amber'
                      ? 'bg-amber-100'
                      : stat.color === 'green'
                      ? 'bg-green-100'
                      : 'bg-red-100'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      stat.color === 'amber'
                        ? 'text-amber-600'
                        : stat.color === 'green'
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

      <div className="grid grid-cols-3 gap-6">
        {/* Pending Approvals - 2 columns */}
        <Card className="col-span-2 p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Pending Approvals</h3>
            <p className="text-sm text-gray-500 mt-1">Items requiring your action</p>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All ({pendingApprovals.length})</TabsTrigger>
              <TabsTrigger value="high">High Priority (2)</TabsTrigger>
              <TabsTrigger value="overdue">Overdue (2)</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4 mt-0">
              {pendingApprovals.map((item) => (
                <div
                  key={item.id}
                  className={`p-5 border-2 rounded-xl ${
                    item.priority === 'high'
                      ? 'border-red-200 bg-red-50/30'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{item.instanceNumber}</h4>
                        <Badge variant="outline" className="text-xs">
                          {item.workflowType}
                        </Badge>
                        {item.priority === 'high' && (
                          <Badge variant="destructive" className="text-xs">
                            HIGH PRIORITY
                          </Badge>
                        )}
                        {item.daysWaiting > 2 && (
                          <Badge variant="destructive" className="text-xs">
                            OVERDUE
                          </Badge>
                        )}
                      </div>
                      <h5 className="text-base font-medium text-gray-900 mb-2">{item.title}</h5>
                      <p className="text-sm text-gray-700 mb-3">{item.details}</p>
                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{item.initiator}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Submitted {item.submittedDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span>{item.currentStep}</span>
                        </div>
                        {item.relatedTo && (
                          <span className="text-blue-600 font-medium">{item.relatedTo}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button size="sm" variant="destructive" className="gap-2">
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm" variant="ghost">
                      Delegate
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="high" className="mt-0">
              <p className="text-center text-gray-500 py-8">
                High priority items will be displayed here
              </p>
            </TabsContent>

            <TabsContent value="overdue" className="mt-0">
              <p className="text-center text-gray-500 py-8">
                Overdue items will be displayed here
              </p>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Recent Actions */}
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Actions</h3>
            <p className="text-sm text-gray-500 mt-1">Latest workflow decisions</p>
          </div>
          <div className="space-y-4">
            {recentActions.map((action, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-xl">
                <div className="flex items-start gap-3 mb-2">
                  {action.action === 'approved' ? (
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-4 h-4 text-red-600" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">{action.workflow}</p>
                    <p className="text-xs text-gray-600 mb-2">{action.title}</p>
                    <div className="flex items-center gap-2">
                      <Avatar className="w-5 h-5">
                        <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                          {action.by
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </AvatarFallback>
                      </Avatar>
                      <p className="text-xs text-gray-500">{action.by}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{action.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            View All History
          </Button>
        </Card>
      </div>
    </div>
  );
}
