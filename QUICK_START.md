# Amosphere - Aviation MRO Platform

## Quick Start Guide

### Login Instructions

The login screen does **NOT** have role selection. Simply enter any email and password to log in. The system automatically detects your role based on your email address and redirects you to the appropriate dashboard.

#### Test Accounts (Email Detection)

Enter any of these email patterns to be assigned different roles:

| Email Pattern | Assigned Role | Dashboard |
|---------------|---------------|-----------|
| Any email (default) | Planner | Planner Dashboard with forecast, compliance, capacity planning |
| Contains "engineer" | Line Engineer | Line Engineer Dashboard with today's tasks, AOG alerts |
| Contains "base" | Base Maintenance | Planner Dashboard (Base variant) |
| Contains "stores" | Stores Manager | Planner Dashboard (Stores variant) |
| Contains "admin" | Administrator | Planner Dashboard with admin access |

**Examples:**
- `planner@airline.com` → Planner role
- `engineer@airline.com` → Line Engineer role
- `base@airline.com` → Base Maintenance role
- `stores@airline.com` → Stores Manager role
- `admin@airline.com` → Administrator role

**Password:** Enter any password (authentication is simulated)

---

## Navigation Guide

### Main Modules Available

#### ✓ Fully Interactive Screens:
1. **Dashboard** (Role-based)
   - Planner Dashboard: Forecast, compliance, capacity, workload trends
   - Line Engineer Dashboard: Today's tasks, AOG alerts, pending parts

2. **Work Orders** → Work Orders List
   - Comprehensive table with filters
   - Detail drawer preview
   - Status pills, priority badges
   - Search and export

3. **Fleet & Assets** → Fleet List
   - Aircraft status cards (GO/AOG/In Check)
   - Utilization rates
   - Next check countdown
   - Defect and MEL tracking

4. **Task Library** → Task Catalog
   - Task categories overview
   - Searchable task list
   - ATA chapters, skill levels, zones

5. **Inventory** → Inventory Dashboard
   - Critical parts alerts
   - Pending requisitions
   - Receiving queue
   - Stock status KPIs

6. **Workflow Center** → Pending Approvals
   - Approval inbox with tabs
   - Quick approve/reject actions
   - Recent activity feed
   - Workflow details

7. **Administration** → User Management
   - User list with MFA status
   - Role distribution
   - Active users stats
   - Session management

#### Module Placeholders (Info Screens):
- **Planning & Forecast** → Shows module features and database integration
- **Purchasing** → Shows module features and database integration
- **Reliability** → Shows module features and database integration
- **Quality & Safety** → Shows module features and database integration

---

## Design System

### Visual Style
- **Font:** Nunito (Google Fonts)
- **Primary Color:** Aviation Blue (#1E40AF)
- **Corner Radius:** 16px (rounded-2xl)
- **Background:** Soft Gray (#F5F6FA)
- **Cards:** White with subtle shadows

### Status Colors
- **GO / Completed:** Green (#10B981)
- **AOG / Critical:** Red (#EF4444)
- **Waiting / Low Stock:** Amber (#F59E0B)
- **In Progress:** Blue (#3B82F6)

### Components
- **StatusPill:** Color-coded status badges
- **DataTable:** Sortable, filterable, exportable tables
- **Cards:** Rounded, elevated panels with consistent padding
- **Charts:** Recharts integration for KPIs and trends

---

## Database Integration

The platform is designed to integrate with **129 tables** and **13 views**, including:

### Key Views Used:
- `v_work_order_summary` - Work order dashboard data
- `v_maintenance_forecast` - Upcoming checks timeline
- `v_compliance_status` - Compliance tracking
- `v_component_status` - Component lifecycle
- `v_active_mel_items` - Active MEL tracking
- `vw_pending_workflow_instances` - Approval queue
- `vw_recent_login_activity` - User session history
- `v_task_complete_details` - Task library data
- `v_task_zones_coverage` - Zone coverage analysis

### Key Tables Referenced:
- `work_orders`, `work_order_parts_list`, `work_shifts`, `work_zones`
- `task_*` (categories, effectivity, relationships, BOM, manuals, zones)
- `workflow_definitions`, `workflow_instances`, `workflow_instance_steps`
- `system_users`, `system_roles`, `system_permissions`, `user_sessions`
- `qa_audits`, `system_audit_log`, `preclusion_audit_log`

---

## Features Demonstrated

### ✓ AMOS-Inspired Modern Design
- Data-dense but clean
- Premium SaaS polish
- Subtle shadows and spacing
- Consistent rounded corners

### ✓ Role-Based Access
- Auto-detection on login (no role selector)
- Different dashboards per role
- Contextual navigation

### ✓ Aviation-Specific UI
- Aircraft registration formatting (SU-GAB)
- ATA chapter references
- FH/FC terminology
- AOG alerts and priority flags
- MEL tracking

### ✓ Complete System Architecture
- 60+ screens mapped across 12 modules
- Reusable component library
- Consistent navigation
- Global search and filters

---

## Screen Count: 97 Total Screens

### Implemented (High-Fidelity): 9 screens
- Login
- Planner Dashboard
- Line Engineer Dashboard
- Work Order List
- Fleet List
- Task Catalog
- Inventory Dashboard
- Pending Approvals
- User Management

### Documented in Sitemap: 88+ additional screens
See `AMOSPHERE_SITEMAP.md` for complete module breakdown

---

## Technical Stack

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI (shadcn/ui)
- **Icons:** Lucide React
- **Charts:** Recharts
- **Fonts:** Nunito (Google Fonts)

---

## Notes

- This is a **frontend demonstration** of the Amosphere MRO platform
- Authentication is simulated (no backend)
- Data is mocked but structured to match real aviation MRO operations
- All screens use consistent design tokens and components
- Platform designed for 1920x1080+ displays (responsive-ready)

---

## Next Steps for Production

1. Connect to backend API (129 tables, 13 views)
2. Implement real authentication with JWT/OAuth
3. Add MFA with authenticator apps
4. Integrate workflow engine
5. Add real-time notifications
6. Implement file upload/download
7. Add print templates for work cards
8. Integrate with external systems (ATA, AD/SB feeds)

---

**Amosphere v2.4.1** - Aviation MRO Platform
© 2024 All Rights Reserved
