import React from 'react';
import { BookOpen, Clock, Users, Wrench, FileText, Plus } from 'lucide-react';
import { DataTable, Column } from '../../components/DataTable';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

interface Task {
  id: string;
  taskNumber: string;
  title: string;
  ata: string;
  category: string;
  interval: string;
  skillLevel: string;
  estimatedHours: number;
  zones: number;
  bomItems: number;
  effectivity: string;
}

const mockTasks: Task[] = [
  {
    id: '1',
    taskNumber: 'TASK-27-001',
    title: 'Aileron Control System - Rigging Check',
    ata: '27 - Flight Controls',
    category: 'Scheduled Maintenance',
    interval: '600 FH / 12 MO',
    skillLevel: 'Level 2',
    estimatedHours: 2.5,
    zones: 3,
    bomItems: 5,
    effectivity: 'A320 Family',
  },
  {
    id: '2',
    taskNumber: 'TASK-32-045',
    title: 'Main Landing Gear - Strut Servicing',
    ata: '32 - Landing Gear',
    category: 'Scheduled Maintenance',
    interval: '500 FH / 6 MO',
    skillLevel: 'Level 2',
    estimatedHours: 4,
    zones: 2,
    bomItems: 8,
    effectivity: 'A320/A321',
  },
  {
    id: '3',
    taskNumber: 'TASK-24-089',
    title: 'Generator Control Unit - Functional Test',
    ata: '24 - Electrical Power',
    category: 'Troubleshooting',
    interval: 'On Condition',
    skillLevel: 'Level 3',
    estimatedHours: 3,
    zones: 1,
    bomItems: 12,
    effectivity: 'All Types',
  },
  {
    id: '4',
    taskNumber: 'TASK-73-012',
    title: 'Engine Fuel System - Leak Check',
    ata: '73 - Engine Fuel',
    category: 'Inspection',
    interval: '300 FH / 3 MO',
    skillLevel: 'Level 2',
    estimatedHours: 1.5,
    zones: 2,
    bomItems: 3,
    effectivity: 'CFM56',
  },
  {
    id: '5',
    taskNumber: 'TASK-49-023',
    title: 'APU - Starter Motor Replacement',
    ata: '49 - APU',
    category: 'Component Replacement',
    interval: 'On Condition',
    skillLevel: 'Level 3',
    estimatedHours: 6,
    zones: 1,
    bomItems: 15,
    effectivity: 'APS3200',
  },
];

const taskCategories = [
  { name: 'Scheduled Maintenance', count: 234, color: 'blue' },
  { name: 'Inspection', count: 156, color: 'green' },
  { name: 'Component Replacement', count: 89, color: 'amber' },
  { name: 'Troubleshooting', count: 67, color: 'purple' },
  { name: 'Modification', count: 45, color: 'red' },
];

export function TaskCatalog() {
  const columns: Column<Task>[] = [
    {
      key: 'taskNumber',
      header: 'Task Number',
      sortable: true,
      render: (row) => <span className="font-semibold text-blue-600">{row.taskNumber}</span>,
    },
    {
      key: 'title',
      header: 'Title',
      width: 'min-w-80',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{row.ata}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => (
        <Badge variant="outline" className="text-xs">
          {row.category}
        </Badge>
      ),
    },
    {
      key: 'interval',
      header: 'Interval',
      render: (row) => <span className="text-sm text-gray-700">{row.interval}</span>,
    },
    {
      key: 'skillLevel',
      header: 'Skill Level',
      render: (row) => (
        <Badge variant="secondary" className="text-xs">
          {row.skillLevel}
        </Badge>
      ),
    },
    {
      key: 'estimatedHours',
      header: 'Est. Hours',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-1 text-gray-700">
          <Clock className="w-3 h-3" />
          <span>{row.estimatedHours}h</span>
        </div>
      ),
    },
    {
      key: 'zones',
      header: 'Zones',
      render: (row) => <span className="text-gray-700">{row.zones}</span>,
    },
    {
      key: 'effectivity',
      header: 'Effectivity',
      render: (row) => <span className="text-sm text-gray-600">{row.effectivity}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Task Library</h2>
          <p className="text-gray-600 mt-1">
            {mockTasks.length} tasks in catalog
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <FileText className="w-4 h-4" />
            Import Tasks
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            Create Task
          </Button>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-5 gap-4">
        {taskCategories.map((category, index) => (
          <Card
            key={index}
            className={`p-4 border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer`}
          >
            <div
              className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${
                category.color === 'blue'
                  ? 'bg-blue-100'
                  : category.color === 'green'
                  ? 'bg-green-100'
                  : category.color === 'amber'
                  ? 'bg-amber-100'
                  : category.color === 'purple'
                  ? 'bg-purple-100'
                  : 'bg-red-100'
              }`}
            >
              <BookOpen
                className={`w-5 h-5 ${
                  category.color === 'blue'
                    ? 'text-blue-600'
                    : category.color === 'green'
                    ? 'text-green-600'
                    : category.color === 'amber'
                    ? 'text-amber-600'
                    : category.color === 'purple'
                    ? 'text-purple-600'
                    : 'text-red-600'
                }`}
              />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1 text-sm">{category.name}</h4>
            <p className="text-2xl font-bold text-gray-900">{category.count}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <Button variant="outline" size="sm" className="bg-white">
          All Categories
        </Button>
        <Button variant="outline" size="sm">
          A320 Family
        </Button>
        <Button variant="outline" size="sm">
          B737 Family
        </Button>
        <Button variant="outline" size="sm">
          Level 2 Skills
        </Button>
        <Button variant="outline" size="sm">
          Level 3 Skills
        </Button>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={mockTasks}
        rowKey={(row) => row.id}
        onRowClick={(task) => console.log('View task:', task)}
      />
    </div>
  );
}
