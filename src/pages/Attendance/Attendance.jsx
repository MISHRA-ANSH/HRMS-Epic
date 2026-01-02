// import "./Attendance.css";

// const Attendance = () => {
//   return (
//     <div className="attendance-page">

//       <div className="attendance-header">
//         <div>
//           <h2>Attendance Management</h2>
//           <p className="sub-text">
//             Track and manage employee attendance
//           </p>
//         </div>
//       </div>

//       <div className="attendance-sstats">
//         <div className="statt-card">
//           <p>Today's Status</p>
//           <h3 className="green">Not Checked In</h3>
//         </div>

//         <div className="stat-card">
//           <p>Work Hours Today</p>
//           <h3>00:00:00</h3>
//         </div>

//         <div className="stat-card">
//           <p>This Month</p>
//           <h3>22 Days</h3>
//         </div>

//         <div className="stat-card">
//           <p>Current Location</p>
//           <h3 className="muted">H-65 Sec 63 Noida</h3>
//         </div>
//       </div>

//       <div className="attendance-middle">
//         <div className="card">
//           <h4>Attendance Status</h4>
//           <p className="muted">Not checked in today</p>

//           <div className="timer-box">
//             <p>Work Timer</p>
//             <h2>00:00:00</h2>
//             <span className="muted">Timer Stopped</span>
//           </div>

//           <button className="btn-primary full">
//             Check In
//           </button>
//         </div>

//         <div className="card">
//           <h4>Attendance Calendar</h4>
//           <p className="muted">View attendance history</p>

//           <div className="calendar">
//             <div className="calendar-header">
//               <button>{"<"}</button>
//               <span>December 2025</span>
//               <button>{">"}</button>
//             </div>

//             <div className="calendar-grid">
//               {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => (
//                 <span key={d} className="day-name">{d}</span>
//               ))}

//               {[...Array(31)].map((_, i) => (
//                 <span
//                   key={i}
//                   className={i + 1 === 30 ? "day active" : "day"}
//                 >
//                   {i + 1}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="card">
//         <h4>Attendance History</h4>
//         <p className="muted">Your recent attendance records</p>

//         <table className="attendance-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Status</th>
//               <th>Check In</th>
//               <th>Check Out</th>
//               <th>Work Hours</th>
//               <th>Location</th>
//               <th>Breaks</th>
//             </tr>
//           </thead>

//           <tbody>
//             <tr>
//               <td>30/12/2025</td>
//               <td><span className="status present">present</span></td>
//               <td>09:00</td>
//               <td>18:00</td>
//               <td>9h</td>
//               <td>Office</td>
//               <td>1</td>
//             </tr>

//             <tr>
//               <td>29/12/2025</td>
//               <td><span className="status late">late</span></td>
//               <td>09:15</td>
//               <td>18:30</td>
//               <td>9.25h</td>
//               <td>Office</td>
//               <td>2</td>
//             </tr>

//             <tr>
//               <td>28/12/2024</td>
//               <td><span className="status absent">absent</span></td>
//               <td>-</td>
//               <td>-</td>
//               <td>0h</td>
//               <td>-</td>
//               <td>0</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       <div className="team-section">
//         <h4>Team Attendance Today</h4>
//         <p className="muted">Current status of team members</p>

//         <div className="team-grid">
//           <div className="team-card present">
//             <strong>Amit Verma</strong>
//             <span>present</span>
//             <p>In: 09:00 | Office</p>
//           </div>

//           <div className="team-card present">
//             <strong>Neha Singh</strong>
//             <span>present</span>
//             <p>In: 08:45 | Remote</p>
//           </div>

//           <div className="team-card late">
//             <strong>Prem Yadav</strong>
//             <span>late</span>
//             <p>In: 09:30 | Office</p>
//           </div>

//           <div className="team-card absent">
//             <strong>Riya sharma</strong>
//             <span>absent</span>
//             <p>-</p>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Attendance;

     












































// import "./Attendance.css";
// import { useState } from "react";

// const Attendance = () => {
//   const today = new Date();

//   const [currentMonth, setCurrentMonth] = useState(today.getMonth());
//   const [currentYear, setCurrentYear] = useState(today.getFullYear());

//   const monthNames = [
//     "January","February","March","April","May","June",
//     "July","August","September","October","November","December"
//   ];

//   const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
//   const firstDay = new Date(currentYear, currentMonth, 1).getDay();

//   const prevMonth = () => {
//     if (currentMonth === 0) {
//       setCurrentMonth(11);
//       setCurrentYear(prev => prev - 1);
//     } else {
//       setCurrentMonth(prev => prev - 1);
//     }
//   };

//   const nextMonth = () => {
//     if (currentMonth === 11) {
//       setCurrentMonth(0);
//       setCurrentYear(prev => prev + 1);
//     } else {
//       setCurrentMonth(prev => prev + 1);
//     }
//   };

//   return (
//     <div className="attendance-page">

//       {/* HEADER */}
//       <div className="attendance-header">
//         <div>
//           <h2>Attendance Management</h2>
//           <p className="sub-text">
//             Track and manage employee attendance
//           </p>
//         </div>
//       </div>

//       {/* STATS */}
//       <div className="attendance-sstats">
//         <div className="stat-card">
//           <p>Today's Status</p>
//           <h3 className="green">Not Checked In</h3>
//         </div>

//         <div className="stat-card">
//           <p>Work Hours Today</p>
//           <h3>00:00</h3>
//         </div>

//         <div className="stat-card">
//           <p>This Month</p>
//           <h3>22 Days</h3>
//         </div>

//         <div className="stat-card">
//           <p>Location</p>
//           <h3 className="muted">Office</h3>
//         </div>
//       </div>

//       {/* MIDDLE */}
//       <div className="attendance-middle">

//         {/* STATUS CARD */}
//         <div className="card">
//           <h4>Attendance Status</h4>
//           <p className="muted">Not checked in today</p>

//           <div className="timer-box">
//             <p>Work Timer</p>
//             <h2>00:00:00</h2>
//             <span className="muted">Timer Stopped</span>
//           </div>

//           <button className="btn-primary full">
//             Check In
//           </button>
//         </div>

//         {/* REAL CALENDAR */}
//         <div className="card">
//           <h4>Attendance Calendar</h4>
//           <p className="muted">View attendance history</p>

//           <div className="calendar">
//             <div className="calendar-header">
//               <button onClick={prevMonth}>‹</button>
//               <span>
//                 {monthNames[currentMonth]} {currentYear}
//               </span>
//               <button onClick={nextMonth}>›</button>
//             </div>

//             <div className="calendar-grid">
//               {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
//                 <span key={d} className="day-name">{d}</span>
//               ))}

//               {/* EMPTY SPACES */}
//               {[...Array(firstDay)].map((_, i) => (
//                 <span key={`e-${i}`} className="day empty"></span>
//               ))}

//               {/* REAL DAYS */}
//               {[...Array(daysInMonth)].map((_, i) => {
//                 const day = i + 1;
//                 const isToday =
//                   day === today.getDate() &&
//                   currentMonth === today.getMonth() &&
//                   currentYear === today.getFullYear();

//                 return (
//                   <span
//                     key={day}
//                     className={`day ${isToday ? "active" : ""}`}
//                   >
//                     {day}
//                   </span>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* HISTORY */}
//       <div className="card">
//         <h4>Attendance History</h4>
//         <p className="muted">Your recent attendance records</p>

//         <table className="attendance-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Status</th>
//               <th>Check In</th>
//               <th>Check Out</th>
//               <th>Work Hours</th>
//               <th>Location</th>
//             </tr>
//           </thead>

//           <tbody>
//             <tr>
//               <td>30/12/2025</td>
//               <td><span className="status present">Present</span></td>
//               <td>09:00</td>
//               <td>18:00</td>
//               <td>9h</td>
//               <td>Office</td>
//             </tr>

//             <tr>
//               <td>29/12/2025</td>
//               <td><span className="status late">Late</span></td>
//               <td>09:15</td>
//               <td>18:30</td>
//               <td>9.25h</td>
//               <td>Office</td>
//             </tr>

//             <tr>
//               <td>28/12/2025</td>
//               <td><span className="status absent">Absent</span></td>
//               <td>-</td>
//               <td>-</td>
//               <td>0h</td>
//               <td>-</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       {/* TEAM */}
//       <div className="team-section">
//         <h4>Team Attendance Today</h4>
//         <p className="muted">Current status of team members</p>

//         <div className="team-grid">
//           <div className="team-card present">
//             <strong>Amit Verma</strong>
//             <span>Present</span>
//             <p>09:00 | Office</p>
//           </div>

//             <div className="team-card late">
//             <strong>Ram Chaudhary</strong>
//             <span>Present</span>
//             <p>09:00 | Office</p>
//           </div>

//           <div className="team-card late">
//             <strong>Prem Yadav</strong>
//             <span>Late</span>
//             <p>09:30 | Office</p>
//           </div>

//           <div className="team-card absent">
//             <strong>Riya Sharma</strong>
//             <span>Absent</span>
//             <p>-</p>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Attendance;




















import "./Attendance.css";
import { useEffect, useState } from "react";


const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
const getFirstDay = (y, m) => new Date(y, m, 1).getDay();


const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmp, setSelectedEmp] = useState("");
  const [filter, setFilter] = useState("all");
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());

  /* LOAD DATA */
  useEffect(() => {
    const emp = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(emp);

    if (!localStorage.getItem("attendance")) {
      generateDummyAttendance(emp);
    }

    const att = JSON.parse(localStorage.getItem("attendance")) || [];
    setAttendance(att);
  }, []);

  /* DUMMY ATTENDANCE (1 MONTH) */
  const generateDummyAttendance = (emps) => {
  const data = [];
  const today = new Date();

  // DECEMBER 2025
  const decStart = new Date(2025, 11, 1); // Dec = 11
  const decEnd = new Date(2025, 11, 31);

  // 2026: yesterday → today
  const janStart = new Date(2026, 0, today.getDate() - 1);

  const ranges = [
    { start: decStart, end: decEnd },
    { start: janStart, end: today },
  ];

  emps.forEach((e) => {
    ranges.forEach(({ start, end }) => {
      for (
        let d = new Date(start);
        d <= end;
        d.setDate(d.getDate() + 1)
      ) {
        const rand = Math.random();
        let status = "present";
        if (rand < 0.2) status = "absent";
        else if (rand < 0.35) status = "late";

        data.push({
          empId: e.id,
          date: d.toISOString().slice(0, 10), // ✅ FIXED FORMAT
          status,
        });
      }
    });
  });

  localStorage.setItem("attendance", JSON.stringify(data));
};

  /* FILTER DATA */
  const filteredData = attendance.filter((a) => {
    if (!selectedEmp) return false;
    if (a.empId !== selectedEmp) return false;
    if (filter === "all") return true;
    return a.status === filter;
  });

  /* EXPORT CSV */
  const exportCSV = () => {
    let csv = "Date,Status\n";
    filteredData.forEach((r) => {
      csv += `${r.date},${r.status}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "attendance.csv";
    link.click();
  };

  return (
    <div className="attendance-page-new">

      {/* FILTER BAR */}
      <div className="top-controls">
        <select onChange={(e) => setSelectedEmp(e.target.value)}>
          <option value="">Select Employee</option>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="present">Present</option>
          <option value="late">Late</option>
          <option value="absent">Absent</option>
        </select>
      </div>

      {/* GRID */}
      <div className="attendance-grid">

        {/* CALENDAR */}
       {/* CALENDAR */}
<div className="box">
  <h4>Calendar View</h4>

  <div className="calendar-header">
    <button
      onClick={() =>
        month === 0
          ? (setMonth(11), setYear(year - 1))
          : setMonth(month - 1)
      }
    >
      ◀
    </button>

    <strong>
      {new Date(year, month).toLocaleString("default", {
        month: "long",
        year: "numeric",
      })}
    </strong>

    <button
      onClick={() =>
        month === 11
          ? (setMonth(0), setYear(year + 1))
          : setMonth(month + 1)
      }
    >
      ▶
    </button>
  </div>

  <div className="calendar-grid">
    {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
      <div key={d} className="day-name">{d}</div>
    ))}

    {Array(getFirstDay(year, month)).fill("").map((_, i) => (
      <div key={`e-${i}`} />
    ))}

    {Array(getDaysInMonth(year, month)).fill("").map((_, i) => {
      const dateStr = `${year}-${String(month + 1).padStart(2,"0")}-${String(i + 1).padStart(2,"0")}`;
      const record = filteredData.find(r => r.date === dateStr);

      return (
        <div
          key={i}
          className={`day-box ${record ? record.status : ""}`}
        >
          {i + 1}
        </div>
      );
    })}
  </div>
</div>



        {/* DAILY LOGS */}
        <div className="box">
          <h4>Daily Logs</h4>
          <ul className="log-list">
            {filteredData.slice(0, 6).map((d, i) => (
              <li key={i}>
                <span>{d.date}</span>
                <span className={`badge ${d.status}`}>{d.status}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* STATUS FILTER */}
        <div className="box">
          <h4>Status Filters</h4>
          <p>Total Records: {filteredData.length}</p>
          <p>Present: {filteredData.filter(d => d.status === "present").length}</p>
          <p>Late: {filteredData.filter(d => d.status === "late").length}</p>
          <p>Absent: {filteredData.filter(d => d.status === "absent").length}</p>
        </div>

        {/* EXPORT */}
        <div className="box center">
          <h4>Export CSV</h4>
          <button className="btnn-primary" onClick={exportCSV}>
            Export Attendance
          </button>
        </div>

      </div>
    </div>
  );
};

export default Attendance;
