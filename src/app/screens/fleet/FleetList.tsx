import React, { useState } from 'react';
import { Plane, AlertCircle, CheckCircle, TrendingUp, Calendar, Settings } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { StatusPill } from '../../components/StatusPill';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

interface Aircraft {
  registration: string;
  type: string;
  msn: string;
  status: 'go' | 'aog' | 'in-check';
  totalFH: number;
  totalFC: number;
  nextCheck: {
    type: string;
    dueFH: number;
    dueFC: number;
    dueDate: string;
    remaining: number;
  };
  base: string;
  utilizationRate: number;
  openDefects: number;
  melItems: number;
}

const mockAircraft: Aircraft[] = [
  {
    registration: 'SU-GAB',
    type: 'A320-232',
    msn: 'MSN 5432',
    status: 'go',
    totalFH: 38450,
    totalFC: 21234,
    nextCheck: {
      type: 'A-Check',
      dueFH: 39000,
      dueFC: 21500,
      dueDate: '2024-12-22',
      remaining: 550,
    },
    base: 'Cairo (CAI)',
    utilizationRate: 11.2,
    openDefects: 2,
    melItems: 0,
  },
  {
    registration: 'SU-GEP',
    type: 'A330-343',
    msn: 'MSN 7621',
    status: 'aog',
    totalFH: 56234,
    totalFC: 28456,
    nextCheck: {
      type: 'C-Check',
      dueFH: 60000,
      dueFC: 30000,
      dueDate: '2025-02-15',
      remaining: 3766,
    },
    base: 'Cairo (CAI)',
    utilizationRate: 10.8,
    openDefects: 5,
    melItems: 1,
  },
  {
    registration: 'SU-GCZ',
    type: 'B737-866',
    msn: 'MSN 3421',
    status: 'go',
    totalFH: 42123,
    totalFC: 23456,
    nextCheck: {
      type: '2A-Check',
      dueFH: 43000,
      dueFC: 24000,
      dueDate: '2024-12-25',
      remaining: 877,
    },
    base: 'Luxor (LXR)',
    utilizationRate: 12.1,
    openDefects: 1,
    melItems: 0,
  },
  {
    registration: 'SU-GDN',
    type: 'A320-232',
    msn: 'MSN 6234',
    status: 'in-check',
    totalFH: 45678,
    totalFC: 25123,
    nextCheck: {
      type: 'C-Check',
      dueFH: 48000,
      dueFC: 26000,
      dueDate: '2024-12-28',
      remaining: 2322,
    },
    base: 'Cairo (CAI)',
    utilizationRate: 0,
    openDefects: 8,
    melItems: 0,
  },
  {
    registration: 'SU-GFM',
    type: 'A320-232',
    msn: 'MSN 5876',
    status: 'go',
    totalFH: 36789,
    totalFC: 20345,
    nextCheck: {
      type: 'A-Check',
      dueFH: 37500,
      dueFC: 21000,
      dueDate: '2025-01-05',
      remaining: 711,
    },
    base: 'Sharm (SSH)',
    utilizationRate: 11.5,
    openDefects: 0,
    melItems: 0,
  },
];

const fleetSummary = {
  total: 5,
  go: 3,
  aog: 1,
  inCheck: 1,
  avgUtilization: 9.12,
  totalDefects: 16,
  totalMEL: 1,
};

export function FleetList() {
  const [selectedAircraft, setSelectedAircraft] = useState<Aircraft | null>(null);

  return (
    <div className="space-y-6">
      {/* Fleet Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Fleet</p>
              <h3 className="text-3xl font-bold text-gray-900">{fleetSummary.total}</h3>
              <div className="mt-2 space-y-1">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-gray-600">GO: {fleetSummary.go}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <span className="text-gray-600">AOG: {fleetSummary.aog}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <span className="text-gray-600">In Check: {fleetSummary.inCheck}</span>
                </div>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Plane className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Avg Utilization</p>
              <h3 className="text-3xl font-bold text-gray-900">{fleetSummary.avgUtilization}</h3>
              <p className="text-sm text-gray-600 mt-2">hours/day</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Open Defects</p>
              <h3 className="text-3xl font-bold text-gray-900">{fleetSummary.totalDefects}</h3>
              <p className="text-sm text-gray-600 mt-2">across fleet</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border-gray-200 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active MEL Items</p>
              <h3 className="text-3xl font-bold text-gray-900">{fleetSummary.totalMEL}</h3>
              <p className="text-sm text-gray-600 mt-2">deferred items</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <Settings className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Fleet List */}
      <Card className="p-6 border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Aircraft Fleet</h3>
            <p className="text-sm text-gray-500 mt-1">Current status and utilization</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Filter by Type
            </Button>
            <Button variant="outline" size="sm">
              Filter by Base
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {mockAircraft.map((aircraft, index) => (
            <div
              key={index}
              className="p-5 border border-gray-200 rounded-2xl hover:shadow-md transition-all cursor-pointer"
              onClick={() => setSelectedAircraft(aircraft)}
            >
              <div className="flex items-start gap-6">
                {/* Aircraft icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    aircraft.status === 'go'
                      ? 'bg-green-100'
                      : aircraft.status === 'aog'
                      ? 'bg-red-100'
                      : 'bg-purple-100'
                  }`}
                >
                  <Plane
                    className={`w-7 h-7 ${
                      aircraft.status === 'go'
                        ? 'text-green-600'
                        : aircraft.status === 'aog'
                        ? 'text-red-600'
                        : 'text-purple-600'
                    }`}
                  />
                </div>

                {/* Aircraft details */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-xl font-bold text-gray-900">{aircraft.registration}</h4>
                    <span className="text-sm text-gray-600">{aircraft.type}</span>
                    <span className="text-sm text-gray-500">{aircraft.msn}</span>
                    <StatusPill status={aircraft.status} />
                    {aircraft.melItems > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        MEL: {aircraft.melItems}
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-5 gap-6 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Base</p>
                      <p className="font-medium text-gray-900">{aircraft.base}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Total FH/FC</p>
                      <p className="font-medium text-gray-900">
                        {aircraft.totalFH.toLocaleString()} / {aircraft.totalFC.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Next Check</p>
                      <p className="font-medium text-gray-900">{aircraft.nextCheck.type}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Due Date</p>
                      <p className="font-medium text-gray-900">{aircraft.nextCheck.dueDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Utilization</p>
                      <p className="font-medium text-gray-900">
                        {aircraft.utilizationRate > 0 ? `${aircraft.utilizationRate} h/day` : 'In Check'}
                      </p>
                    </div>
                  </div>

                  {/* Next check progress */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                      <span>Progress to next {aircraft.nextCheck.type}</span>
                      <span>{aircraft.nextCheck.remaining} FH remaining</span>
                    </div>
                    <Progress
                      value={
                        ((aircraft.totalFH / aircraft.nextCheck.dueFH) * 100)
                      }
                      className="h-2"
                    />
                  </div>
                </div>

                {/* Quick stats */}
                <div className="flex flex-col gap-3 items-end">
                  {aircraft.openDefects > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Open Defects</p>
                      <p className="text-lg font-semibold text-amber-600">
                        {aircraft.openDefects}
                      </p>
                    </div>
                  )}
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
