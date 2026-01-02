import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">🏢</div>
        <div>
          <h3>HRMS</h3>
          <span>Portal</span>
        </div>
      </div>

      {/* User */}
      <div className="sidebar-user">
        <div className="avatar">EWT</div>
        <div>
          <h4>Ansh Mishra</h4>
          <p>System Administrator</p>
          <span className="role">ADMIN</span>
        </div>
      </div>

      {/* Menu */}
      <ul className="menu">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            📊 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/employees"
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            👥 Employees
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/leaves"
            className="menu-link"
          >
            📅 Leave Management
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/attendance"
            className="menu-link"
          >
            ⏱ Attendance
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/payroll"
            className="menu-link"
          >
            💰 Payroll
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/timesheet"
            className="menu-link"
          >
            🧾 Timesheet
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className="menu-link"
          >
            💻 Settings
          </NavLink>
        </li>
      </ul>

      {/* Logout */}
      <div className="logout">🚪 Logout</div>
    </aside>
  );
};

export default Sidebar;
