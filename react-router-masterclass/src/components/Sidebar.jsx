import { NavLink } from 'react-router';
import {
  LayoutDashboard,
  Users,
  Settings,
  ChartNoAxesColumnDecreasing
} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">
        Admin Panel
      </div>

      <nav className="sidebar-nav">

        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/dashboard/users"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <Users size={20} />
          <span>Users</span>
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <NavLink
          to="/dashboard/reports"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <ChartNoAxesColumnDecreasing size={20} />
          <span>Reports</span>
        </NavLink>

      </nav>
    </aside>
  );
}

export default Sidebar;