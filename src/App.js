import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "./components/layout/Sidebar";
import TopNavbar from "./components/layout/TopNavbar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Employees from "./pages/Employees/Employees";
import LeaveManagement from "./pages/LeaveManagement/LeaveManagement";
import Attendance from "./pages/Attendance/Attendance";
import Payroll from "./pages/Payroll/Payroll";
import Timesheet from "./pages/Timesheet/Timesheet";
import Settings from "./pages/Settings/Settings";
import EmployeeView from "./pages/Employees/EmployeeView";
import EmployeeEdit from "./pages/Employees/EmployeeEdit";
import "./App.css";

function App() {
  // LocalStorage se theme uthao ya default light rakho
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <div className="main">
          {/* Navbar ko state pass kar di */}
          <TopNavbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <div className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/Leaves" element={<LeaveManagement />} />
              <Route path="/Attendance" element={<Attendance />} />
              <Route path="/Payroll" element={<Payroll />} />
              <Route path="/Timesheet" element={<Timesheet />} />
              <Route path="/Settings" element={<Settings />} />
              <Route path="/employees/view/:id" element={<EmployeeView />} />
              <Route path="/employees/edit/:id" element={<EmployeeEdit />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;