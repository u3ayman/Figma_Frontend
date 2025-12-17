import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface AppTopbarProps {
  title: string;
  showFilters?: boolean;
  onProfileClick?: () => void;
  onLogout?: () => void;
  userRole?: string;
  userName?: string;
}

export function AppTopbar({
  title,
  showFilters = true,
  onProfileClick,
  onLogout,
  userRole = 'Planner',
  userName = 'John Smith',
}: AppTopbarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between gap-6">
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>

        {/* Global Search */}
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search aircraft, WO, part no, task..."
            className="pl-10 bg-gray-50 border-gray-200"
          />
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="flex items-center gap-3">
            <Select defaultValue="all-bases">
              <SelectTrigger className="w-32 bg-gray-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-bases">All Bases</SelectItem>
                <SelectItem value="cairo">Cairo (CAI)</SelectItem>
                <SelectItem value="luxor">Luxor (LXR)</SelectItem>
                <SelectItem value="sharm">Sharm (SSH)</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all-fleet">
              <SelectTrigger className="w-32 bg-gray-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-fleet">All Fleet</SelectItem>
                <SelectItem value="a320">A320 Family</SelectItem>
                <SelectItem value="b737">B737 Family</SelectItem>
                <SelectItem value="a330">A330 Family</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="current-month">
              <SelectTrigger className="w-36 bg-gray-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="current-quarter">Current Quarter</SelectItem>
                <SelectItem value="current-year">Current Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 hover:bg-gray-50 rounded-xl px-3 py-2 transition-colors">
                <Avatar className="w-9 h-9">
                  <AvatarFallback className="bg-blue-100 text-blue-700">
                    {userName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900">{userName}</p>
                  <p className="text-xs text-gray-500">{userRole}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onProfileClick}>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Recent Logins</DropdownMenuItem>
              <DropdownMenuItem>Change Password</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout}>Log Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
