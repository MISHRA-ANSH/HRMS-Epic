// import "./Employees.css";

// const Employees = () => {
//   const employeesData = [
//     {
//       id: "EMP001",
//       name: "Prem Yadav",
//       role: "System Administrator",
//       department: "IT",
//       status: "Active",
//       joiningDate: "15 Jan 2020",
//       email: "admin@company.com",
//       phone: "+1234567890",
//       avatar: "PY",
//     },
//     {
//       id: "EMP002",
//       name: "Riya Sharma",
//       role: "HR Manager",
//       department: "HR",
//       status: "Active",
//       joiningDate: "10 Mar 2019",
//       email: "riya@company.com",
//       phone: "+1234567891",
//       avatar: "RS",
//     },
//     {
//       id: "EMP003",
//       name: "Amit Verma",
//       role: "Accountant",
//       department: "Finance",
//       status: "Active",
//       joiningDate: "22 Jul 2021",
//       email: "amit@company.com",
//       phone: "+1234567892",
//       avatar: "AV",
//     },
//     {
//       id: "EMP004",
//       name: "Neha Singh",
//       role: "UI/UX Designer",
//       department: "IT",
//       status: "Inactive",
//       joiningDate: "05 Feb 2018",
//       email: "neha@company.com",
//       phone: "+1234567893",
//       avatar: "NS",
//     },
//     {
//       id: "EMP005",
//       name: "Rahul Mehta",
//       role: "Backend Developer",
//       department: "IT",
//       status: "Active",
//       joiningDate: "12 Dec 2022",
//       email: "rahul@company.com",
//       phone: "+1234567894",
//       avatar: "RM",
//     },
//     {
//       id: "EMP006",
//       name: "Anjali Patel",
//       role: "Recruiter",
//       department: "HR",
//       status: "Active",
//       joiningDate: "18 Aug 2020",
//       email: "anjali@company.com",
//       phone: "+1234567895",
//       avatar: "AP",
//     },
//     {
//       id: "EMP007",   
//       name: "Vikas Kumar",
//       role: "QA Engineer",
//       department: "IT",
//       status: "Active",
//       joiningDate: "30 Jun 2019",
//       email: "vikas@company.com",
//       phone: "+1234567896",
//       avatar: "VK",
//     },
//     {
//       id: "EMP008",
//       name: "Pooja Nair",
//       role: "Finance Analyst",
//       department: "Finance",
//       status: "Inactive",
//       joiningDate: "14 Apr 2017",
//       email: "pooja@company.com",
//       phone: "+1234567897",
//       avatar: "PN",
//     },
//     {
//       id: "EMP009",
//       name: "Sandeep Joshi",
//       role: "Project Manager",
//       department: "IT",
//       status: "Active",
//       joiningDate: "09 Sep 2016",
//       email: "sandeep@company.com",
//       phone: "+1234567898",
//       avatar: "SJ",
//     },
//     {
//       id: "EMP010",
//       name: "Kiran Rao",
//       role: "Operations Executive",
//       department: "HR",
//       status: "Active",
//       joiningDate: "01 Jan 2023",
//       email: "kiran@company.com",
//       phone: "+1234567899",
//       avatar: "KR",
//     },
//   ];

//   const totalEmployees = employeesData.length;
//   const activeEmployees = employeesData.filter(
//     (emp) => emp.status === "Active"
//   ).length;
//   const inactiveEmployees = employeesData.filter(
//     (emp) => emp.status === "Inactive"
//   ).length;

//   return (
//     <div className="emp-page">
//       <div className="emp-header">
//         <div>
//           <h2>Employee Management</h2>
//           <p className="sub-text">Manage and view employee information</p>
//         </div>

//         <div className="emp-actions">
//           <button className="btn-outline">Export</button>
//           <button className="btn-primary">+ Add Employee</button>
//         </div>
//       </div>

//       <div className="emp-stats">
//         <div className="stat-card">
//           <p>Total Employees</p>
//           <h3>{totalEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Active</p>
//           <h3>{activeEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Inactive</p>
//           <h3>{inactiveEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Departments</p>
//           <h3>3</h3>
//         </div>
//       </div>

//       <div className="emp-table-card">
//         <div className="table-header">
//           <div>
//             <h4>Employee Directory</h4>
//             <p className="sub-text">Search and filter employees</p>
//           </div>
//         </div>

//         <div className="filters">
//           <input
//             type="text"
//             placeholder="Search by name, email, or employee ID"
//           />
//           <select>
//             <option>All Departments</option>
//             <option>IT</option>
//             <option>HR</option>
//             <option>Finance</option>
//           </select>
//           <select>
//             <option>All Status</option>
//             <option>Active</option>
//             <option>Inactive</option>
//           </select>
//           <button className="btn-outline">More Filters</button>
//         </div>
                               

//         <table className="emp-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Department</th>
//               <th>Status</th>
//               <th>Joining Date</th>
//               <th>Contact</th>
//               <th className="center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {employeesData.map((emp) => (
//               <tr key={emp.id}>
//                 <td className="emp-info">
//                   <div className="emp-avatar">{emp.avatar}</div>
//                   <div>
//                     <strong>{emp.name}</strong>
//                     <div className="muted">
//                       {emp.role} • {emp.id}
//                     </div>
//                   </div>
//                 </td>

//                 <td>
//                   <span className="tag">{emp.department}</span>
//                 </td>

//                 <td>
//                   <span
//                     className={`status ${
//                       emp.status === "Active" ? "active" : "inactive"
//                     }`}
//                   >
//                     {emp.status}
//                   </span>
//                 </td>

//                 <td>{emp.joiningDate}</td>

//                 <td>
//                   <div className="contact">
//                     <span>{emp.email}</span>
//                     <span>{emp.phone}</span>
//                   </div>
//                 </td>

//                 <td className="actions center">
//                   <button title="View">👁</button>
//                   <button title="Edit">✏️</button>
//                   <button title="Deactivate">🗑</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Employees;







































// import "./Employees.css";
// import { useEffect, useState } from "react";

// const STORAGE_KEY = "employees_data_v1";

// const Employees = () => {
  
//   const defaultEmployees = [
//     {
//       id: "EMP001",
//       name: "Prem Yadav",
//       role: "System Administrator",
//       department: "IT",
//       status: "Active",
//       joiningDate: "15 Jan 2020",
//       email: "admin@company.com",
//       phone: "+1234567890",
//       avatar: "PY",
//     },
//     {
//       id: "EMP002",
//       name: "Riya Sharma",
//       role: "HR Manager",
//       department: "HR",
//       status: "Active",
//       joiningDate: "10 Mar 2019",
//       email: "riya@company.com",
//       phone: "+1234567891",
//       avatar: "RS",
//     },
//     {
//       id: "EMP003",
//       name: "Amit Verma",
//       role: "Accountant",
//       department: "Finance",
//       status: "Active",
//       joiningDate: "22 Jul 2021",
//       email: "amit@company.com",
//       phone: "+1234567892",
//       avatar: "AV",
//     },
//     {
//       id: "EMP004",
//       name: "Neha Singh",
//       role: "UI/UX Designer",
//       department: "IT",
//       status: "Inactive",
//       joiningDate: "05 Feb 2018",
//       email: "neha@company.com",
//       phone: "+1234567893",
//       avatar: "NS",
//     },
//     {
//       id: "EMP005",
//       name: "Rahul Mehta",
//       role: "Backend Developer",
//       department: "IT",
//       status: "Active",
//       joiningDate: "12 Dec 2022",
//       email: "rahul@company.com",
//       phone: "+1234567894",
//       avatar: "RM",
//     },
//     {
//       id: "EMP006",
//       name: "Anjali Patel",
//       role: "Recruiter",
//       department: "HR",
//       status: "Active",
//       joiningDate: "18 Aug 2020",
//       email: "anjali@company.com",
//       phone: "+1234567895",
//       avatar: "AP",
//     },
//     {
//       id: "EMP007",
//       name: "Vikas Kumar",
//       role: "QA Engineer",
//       department: "IT",
//       status: "Active",
//       joiningDate: "30 Jun 2019",
//       email: "vikas@company.com",
//       phone: "+1234567896",
//       avatar: "VK",
//     },
//     {
//       id: "EMP008",
//       name: "Pooja Nair",
//       role: "Finance Analyst",
//       department: "Finance",
//       status: "Inactive",
//       joiningDate: "14 Apr 2017",
//       email: "pooja@company.com",
//       phone: "+1234567897",
//       avatar: "PN",
//     },
//     {
//       id: "EMP009",
//       name: "Sandeep Joshi",
//       role: "Project Manager",
//       department: "IT",
//       status: "Active",
//       joiningDate: "09 Sep 2016",
//       email: "sandeep@company.com",
//       phone: "+1234567898",
//       avatar: "SJ",
//     },
//     {
//       id: "EMP010",
//       name: "Kiran Rao",
//       role: "Operations Executive",
//       department: "HR",
//       status: "Active",
//       joiningDate: "01 Jan 2023",
//       email: "kiran@company.com",
//       phone: "+1234567899",
//       avatar: "KR",
//     },
//   ];

  
//   const [employees, setEmployees] = useState([]);
//   const [search, setSearch] = useState("");
//   const [deptFilter, setDeptFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [viewEmp, setViewEmp] = useState(null);
//   const [editEmp, setEditEmp] = useState(null);

 
//   useEffect(() => {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved) {
//       setEmployees(JSON.parse(saved));
//     } else {
//       setEmployees(defaultEmployees);
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEmployees));
//     }
//   }, []);

//   useEffect(() => {
//     if (employees.length) {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
//     }
//   }, [employees]);

  
//   const filteredEmployees = employees.filter((emp) => {
//     const matchSearch =
//       emp.name.toLowerCase().includes(search.toLowerCase()) ||
//       emp.email.toLowerCase().includes(search.toLowerCase()) ||
//       emp.id.toLowerCase().includes(search.toLowerCase());

//     const matchDept =
//       deptFilter === "All" || emp.department === deptFilter;

//     const matchStatus =
//       statusFilter === "All" || emp.status === statusFilter;

//     return matchSearch && matchDept && matchStatus;
//   });

 
//   const handleSaveEdit = () => {
//     setEmployees((prev) =>
//       prev.map((emp) =>
//         emp.id === editEmp.id ? editEmp : emp
//       )
//     );
//     setEditEmp(null);
//   };

 
//   const totalEmployees = employees.length;
//   const activeEmployees = employees.filter((e) => e.status === "Active").length;
//   const inactiveEmployees = employees.filter((e) => e.status === "Inactive").length;

//   return (
//     <div className="emp-page">
   
//       <div className="emp-header">
//         <div>
//           <h2>Employee Management</h2>
//           <p className="sub-text">Manage and view employee information</p>
//         </div>

//         <div className="emp-actions">
//           <button className="btn-outline">Export</button>
//           <button className="btn-primary">+ Add Employee</button>
//         </div>
//       </div>

      
//       <div className="emp-stats">
//         <div className="stat-card">
//           <p>Total Employees</p>
//           <h3>{totalEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Active</p>
//           <h3>{activeEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Inactive</p>
//           <h3>{inactiveEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Departments</p>
//           <h3>3</h3>
//         </div>
//       </div>

    
//       <div className="emp-table-card">
//         <div className="filters">
//           <input
//             placeholder="Search by name, email, or employee ID"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
//             <option value="All">All Departments</option>
//             <option>IT</option>
//             <option>HR</option>
//             <option>Finance</option>
//           </select>

//           <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//             <option value="All">All Status</option>
//             <option>Active</option>
//             <option>Inactive</option>
//           </select>
//         </div>

//         <table className="emp-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Department</th>
//               <th>Status</th>
//               <th>Joining Date</th>
//               <th>Contact</th>
//               <th className="center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredEmployees.map((emp) => (
//               <tr key={emp.id}>
//                 <td className="emp-info">
//                   <div className="emp-avatar">{emp.avatar}</div>
//                   <div>
//                     <strong>{emp.name}</strong>
//                     <div className="muted">
//                       {emp.role} • {emp.id}
//                     </div>
//                   </div>
//                 </td>

//                 <td><span className="tag">{emp.department}</span></td>

//                 <td>
//                   <span className={`status ${emp.status === "Active" ? "active" : "inactive"}`}>
//                     {emp.status}
//                   </span>
//                 </td>

//                 <td>{emp.joiningDate}</td>

//                 <td className="contact">
//                   <span>{emp.email}</span>
//                   <span>{emp.phone}</span>
//                 </td>

//                 <td className="actions center">
//                   <button onClick={() => setViewEmp(emp)}>👁</button>
//                   <button onClick={() => setEditEmp({ ...emp })}>✏️</button>
//                   <button
//                     onClick={() =>
//                       setEmployees((prev) =>
//                         prev.map((e) =>
//                           e.id === emp.id ? { ...e, status: "Inactive" } : e
//                         )
//                       )
//                     }
//                   >
//                     🗑
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

// {viewEmp && (
//   <div className="emp-modal-backdrop">
//     <div className="emp-modal">
   
//       <div className="emp-modal-header">
//         <div>
//           <h3>Employee Details</h3>
//           <p className="sub-text">
//             Complete information for {viewEmp.name}
//           </p>
//         </div>

//         <button
//           className="close-btn"
//           onClick={() => setViewEmp(null)}
//         >
//           ✕
//         </button>
//       </div>

//       <div className="emp-modal-body">
        
//         <div className="emp-modal-section">
//           <h4>Personal Information</h4>

//           <p><strong>Name:</strong> {viewEmp.name}</p>
//           <p><strong>Email:</strong> {viewEmp.email}</p>
//           <p><strong>Phone:</strong> {viewEmp.phone}</p>
//           <p><strong>Address:</strong> 123 Tech Street, Silicon Valley</p>
//           <p><strong>Emergency Contact:</strong> +91 9876543210</p>
//         </div>

      
//         <div className="emp-modal-section">
//           <h4>Professional Information</h4>

//           <p><strong>Employee ID:</strong> {viewEmp.id}</p>
//           <p><strong>Department:</strong> {viewEmp.department}</p>
//           <p><strong>Designation:</strong> {viewEmp.role}</p>
//           <p><strong>Manager:</strong> N/A</p>
//           <p><strong>Joining Date:</strong> {viewEmp.joiningDate}</p>
//           <p><strong>Status:</strong> {viewEmp.status}</p>
//         </div>
//       </div>

    
//       <div className="emp-modal-footer">
//         <button
//           className="btn-outline"
//           onClick={() => setViewEmp(null)}
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   </div>
// )}


     
//       {editEmp && (
//         <div className="emp-edit-modal">
//           <input
//             value={editEmp.name}
//             onChange={(e) => setEditEmp({ ...editEmp, name: e.target.value })}
//           />
//           <select
//             value={editEmp.status}
//             onChange={(e) => setEditEmp({ ...editEmp, status: e.target.value })}
//           >
//             <option>Active</option>
//             <option>Inactive</option>
//           </select>
//           <button onClick={handleSaveEdit}>Save</button>
//           <button onClick={() => setEditEmp(null)}>Cancel</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Employees;

































// import "./Employees.css";
// import { useEffect, useState } from "react";

// const STORAGE_KEY = "employees_data_v1";

// const defaultEmployees = [
//   {
//     id: "EMP001",
//     name: "Prem Yadav",
//     role: "System Administrator",
//     department: "IT",
//     status: "Active",
//     joiningDate: "15 Jan 2020",
//     email: "admin@company.com",
//     phone: "+1234567890",
//     avatar: "PY",
//   },
//   {
//     id: "EMP002",
//     name: "Riya Sharma",
//     role: "HR Manager",
//     department: "HR",
//     status: "Active",
//     joiningDate: "10 Mar 2019",
//     email: "riya@company.com",
//     phone: "+1234567891",
//     avatar: "RS",
//   },
//   {
//     id: "EMP003",
//     name: "Amit Verma",
//     role: "Accountant",
//     department: "Finance",
//     status: "Active",
//     joiningDate: "22 Jul 2021",
//     email: "amit@company.com",
//     phone: "+1234567892",
//     avatar: "AV",
//   },
//   {
//     id: "EMP004",
//     name: "Neha Singh",
//     role: "UI/UX Designer",
//     department: "IT",
//     status: "Inactive",
//     joiningDate: "05 Feb 2018",
//     email: "neha@company.com",
//     phone: "+1234567893",
//     avatar: "NS",
//   },
//   {
//     id: "EMP005",
//     name: "Rahul Mehta",
//     role: "Backend Developer",
//     department: "IT",
//     status: "Active",
//     joiningDate: "12 Dec 2022",
//     email: "rahul@company.com",
//     phone: "+1234567894",
//     avatar: "RM",
//   },
//   {
//     id: "EMP006",
//     name: "Anjali Patel",
//     role: "Recruiter",
//     department: "HR",
//     status: "Active",
//     joiningDate: "18 Aug 2020",
//     email: "anjali@company.com",
//     phone: "+1234567895",
//     avatar: "AP",
//   },
//   {
//     id: "EMP007",
//     name: "Vikas Kumar",
//     role: "QA Engineer",
//     department: "IT",
//     status: "Active",
//     joiningDate: "30 Jun 2019",
//     email: "vikas@company.com",
//     phone: "+1234567896",
//     avatar: "VK",
//   },
//   {
//     id: "EMP008",
//     name: "Pooja Nair",
//     role: "Finance Analyst",
//     department: "Finance",
//     status: "Inactive",
//     joiningDate: "14 Apr 2017",
//     email: "pooja@company.com",
//     phone: "+1234567897",
//     avatar: "PN",
//   },
//   {
//     id: "EMP009",
//     name: "Sandeep Joshi",
//     role: "Project Manager",
//     department: "IT",
//     status: "Active",
//     joiningDate: "09 Sep 2016",
//     email: "sandeep@company.com",
//     phone: "+1234567898",
//     avatar: "SJ",
//   },
//   {
//     id: "EMP010",
//     name: "Kiran Rao",
//     role: "Operations Executive",
//     department: "HR",
//     status: "Active",
//     joiningDate: "01 Jan 2023",
//     email: "kiran@company.com",
//     phone: "+1234567899",
//     avatar: "KR",
//   },
// ];

// const Employees = () => {
//   const [employees, setEmployees] = useState([]);
//   const [search, setSearch] = useState("");
//   const [deptFilter, setDeptFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [viewEmp, setViewEmp] = useState(null);
//   const [editEmp, setEditEmp] = useState(null);

//   useEffect(() => {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved) {
//       setEmployees(JSON.parse(saved));
//     } else {
//       setEmployees(defaultEmployees);
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEmployees));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
//   }, [employees]);

//   const filteredEmployees = employees.filter((emp) => {
//     const matchSearch =
//       emp.name.toLowerCase().includes(search.toLowerCase()) ||
//       emp.email.toLowerCase().includes(search.toLowerCase()) ||
//       emp.id.toLowerCase().includes(search.toLowerCase());

//     const matchDept =
//       deptFilter === "All" || emp.department === deptFilter;

//     const matchStatus =
//       statusFilter === "All" || emp.status === statusFilter;

//     return matchSearch && matchDept && matchStatus;
//   });

//   const handleSaveEdit = () => {
//     setEmployees((prev) =>
//       prev.map((emp) =>
//         emp.id === editEmp.id ? editEmp : emp
//       )
//     );
//     setEditEmp(null);
//   };

//   const totalEmployees = employees.length;
//   const activeEmployees = employees.filter(e => e.status === "Active").length;
//   const inactiveEmployees = employees.filter(e => e.status === "Inactive").length;

//   return (
//     <div className="emp-page">
//       <div className="emp-header">
//         <div>
//           <h2>Employee Management</h2>
//           <p className="sub-text">Manage and view employee information</p>
//         </div>
//       </div>

//       <div className="emp-stats">
//         <div className="stat-card">
//           <p>Total Employees</p>
//           <h3>{totalEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Active</p>
//           <h3>{activeEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Inactive</p>
//           <h3>{inactiveEmployees}</h3>
//         </div>
//         <div className="stat-card">
//           <p>Departments</p>
//           <h3>3</h3>
//         </div>
//       </div>

//       <div className="emp-table-card">
//         <div className="filters">
//           <input
//             placeholder="Search by name, email, or employee ID"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
//             <option value="All">All Departments</option>
//             <option>IT</option>
//             <option>HR</option>
//             <option>Finance</option>
//           </select>

//           <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
//             <option value="All">All Status</option>
//             <option>Active</option>
//             <option>Inactive</option>
//           </select>
//         </div>

//         <table className="emp-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Department</th>
//               <th>Status</th>
//               <th>Joining Date</th>
//               <th>Contact</th>
//               <th className="center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredEmployees.map((emp) => (
//               <tr key={emp.id}>
//                 <td className="emp-info">
//                   <div className="emp-avatar">{emp.avatar}</div>
//                   <div>
//                     <strong>{emp.name}</strong>
//                     <div className="muted">
//                       {emp.role} • {emp.id}
//                     </div>
//                   </div>
//                 </td>

//                 <td><span className="tag">{emp.department}</span></td>

//                 <td>
//                   <span className={`status ${emp.status === "Active" ? "active" : "inactive"}`}>
//                     {emp.status}
//                   </span>
//                 </td>

//                 <td>{emp.joiningDate}</td>

//                 <td className="contact">
//                   <span>{emp.email}</span>
//                   <span>{emp.phone}</span>
//                 </td>

//                 <td className="actions center">
//                   <button onClick={() => setViewEmp(emp)}>👁</button>
//                   <button onClick={() => setEditEmp({ ...emp })}>✏️</button>
//                   <button
//                     onClick={() =>
//                       setEmployees(prev =>
//                         prev.map(e =>
//                           e.id === emp.id ? { ...e, status: "Inactive" } : e
//                         )
//                       )
//                     }
//                   >
//                     🗑
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {viewEmp && (
//         <div className="emp-view-overlay">
//           <div className="emp-view-modal">
//             <button className="close-btn" onClick={() => setViewEmp(null)}>✕</button>

//             <h3>Employee Details</h3>

//             <div className="emp-view-grid">
//               <div>
//                 <h4>Personal Info</h4>
//                 <p><strong>Name:</strong> {viewEmp.name}</p>
//                 <p><strong>Email:</strong> {viewEmp.email}</p>
//                 <p><strong>Phone:</strong> {viewEmp.phone}</p>
//               </div>

//               <div>
//                 <h4>Professional Info</h4>
//                 <p><strong>ID:</strong> {viewEmp.id}</p>
//                 <p><strong>Department:</strong> {viewEmp.department}</p>
//                 <p><strong>Role:</strong> {viewEmp.role}</p>
//                 <p><strong>Status:</strong> {viewEmp.status}</p>
//                 <p><strong>Joining:</strong> {viewEmp.joiningDate}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {editEmp && (
//         <div className="emp-view-overlay">
//           <div className="emp-view-modal">
//             <button className="close-btn" onClick={() => setEditEmp(null)}>✕</button>

//             <h3>Edit Employee</h3>

//             <div className="emp-view-grid">
//               <div>
//                 <label>Name</label>
//                 <input
//                   value={editEmp.name}
//                   onChange={(e) =>
//                     setEditEmp({ ...editEmp, name: e.target.value })
//                   }
//                 />

//                 <label>Email</label>
//                 <input
//                   value={editEmp.email}
//                   onChange={(e) =>
//                     setEditEmp({ ...editEmp, email: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <label>Status</label>
//                 <select
//                   value={editEmp.status}
//                   onChange={(e) =>
//                     setEditEmp({ ...editEmp, status: e.target.value })
//                   }
//                 >
//                   <option>Active</option>
//                   <option>Inactive</option>
//                 </select>

//                 <label>Department</label>
//                 <input
//                   value={editEmp.department}
//                   onChange={(e) =>
//                     setEditEmp({ ...editEmp, department: e.target.value })
//                   }
//                 />
//               </div>
//             </div>

//             <div style={{ textAlign: "right", marginTop: "20px" }}>
//               <button className="btn-outline" onClick={() => setEditEmp(null)}>
//                 Cancel
//               </button>
//               <button
//                 className="btn-primary"
//                 style={{ marginLeft: "10px" }}
//                 onClick={handleSaveEdit}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Employees;































// import "./Employees.css";
// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";

// const STORAGE_KEY = "employees_data_v1";

// const defaultEmployees = [
//   { id:"EMP001", name:"Prem Yadav", role:"System Administrator", department:"IT", status:"Active", joiningDate:"15 Jan 2020", email:"prem@company.com", phone:"+91 9876543210", avatar:"PY"},
//   { id:"EMP002", name:"Riya Sharma", role:"HR Manager", department:"HR", status:"Active", joiningDate:"10 Mar 2019", email:"riya@company.com", phone:"+91 9876543211", avatar:"RS"},
//   { id:"EMP003", name:"Amit Verma", role:"Accountant", department:"Finance", status:"Active", joiningDate:"22 Jul 2021", email:"amit@company.com", phone:"+91 9876543212", avatar:"AV"},
//   { id:"EMP004", name:"Neha Singh", role:"UI/UX Designer", department:"IT", status:"Inactive", joiningDate:"05 Feb 2018", email:"neha@company.com", phone:"+91 9876543213", avatar:"NS"},
//   { id:"EMP005", name:"Rahul Mehta", role:"Backend Developer", department:"IT", status:"Active", joiningDate:"12 Dec 2022", email:"rahul@company.com", phone:"+91 9876543214", avatar:"RM"},
//   { id:"EMP006", name:"Anjali Patel", role:"Recruiter", department:"HR", status:"Active", joiningDate:"18 Aug 2020", email:"anjali@company.com", phone:"+91 9876543215", avatar:"AP"},
//   { id:"EMP007", name:"Vikas Kumar", role:"QA Engineer", department:"IT", status:"Active", joiningDate:"30 Jun 2019", email:"vikas@company.com", phone:"+91 9876543216", avatar:"VK"},
//   { id:"EMP008", name:"Pooja Nair", role:"Finance Analyst", department:"Finance", status:"Inactive", joiningDate:"14 Apr 2017", email:"pooja@company.com", phone:"+91 9876543217", avatar:"PN"},
//   { id:"EMP009", name:"Sandeep Joshi", role:"Project Manager", department:"IT", status:"Active", joiningDate:"09 Sep 2016", email:"sandeep@company.com", phone:"+91 9876543218", avatar:"SJ"},
//   { id:"EMP010", name:"Kiran Rao", role:"Operations Executive", department:"HR", status:"Active", joiningDate:"01 Jan 2023", email:"kiran@company.com", phone:"+91 9876543219", avatar:"KR"},
// ];

// const Employees = () => {
//   const [employees, setEmployees] = useState([]);
//   const [search, setSearch] = useState("");
//   const [deptFilter, setDeptFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");

//   const [viewEmp, setViewEmp] = useState(null);
//   const [editEmp, setEditEmp] = useState(null);
//   const [addEmpOpen, setAddEmpOpen] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteId, setDeleteId] = useState(null);


//   const [newEmp, setNewEmp] = useState({
//     name:"",
//     email:"",
//     phone:"",
//     department:"",
//     role:"",
//     status:"Active",
//     joiningDate:"",
//   });

//   useEffect(() => {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved) {
//       setEmployees(JSON.parse(saved));
//     } else {
//       setEmployees(defaultEmployees);
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEmployees));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
//   }, [employees]);

//   const filteredEmployees = employees.filter(emp => {
//     const s =
//       emp.name.toLowerCase().includes(search.toLowerCase()) ||
//       emp.email.toLowerCase().includes(search.toLowerCase()) ||
//       emp.id.toLowerCase().includes(search.toLowerCase());

//     const d = deptFilter === "All" || emp.department === deptFilter;
//     const st = statusFilter === "All" || emp.status === statusFilter;

//     return s && d && st;
//   });

//   const handleAddEmployee = () => {
//     const id = `EMP${String(employees.length + 1).padStart(3, "0")}`;
//     const avatar = newEmp.name
//       .split(" ")
//       .map(n => n[0])
//       .join("")
//       .toUpperCase();

//     setEmployees([...employees, { ...newEmp, id, avatar }]);
//     setAddEmpOpen(false);
//     setNewEmp({
//       name:"",
//       email:"",
//       phone:"",
//       department:"",
//       role:"",
//       status:"Active",
//       joiningDate:"",
//     });
//   };
//   const exportEmployees = () => {
//   if (!employees.length) return;

//   const headers = [
//     "ID",
//     "Name",
//     "Email",
//     "Phone",
//     "Department",
//     "Role",
//     "Status",
//     "Joining Date"
//   ];

//   let csv = headers.join(",") + "\n";

//   employees.forEach(emp => {
//     csv += [
//       emp.id,
//       emp.name,
//       emp.email,
//       emp.phone,
//       emp.department,
//       emp.role,
//       emp.status,
//       emp.joiningDate
//     ].join(",") + "\n";
//   });

//   const blob = new Blob([csv], { type: "text/csv" });
//   const url = URL.createObjectURL(blob);

//   const a = document.createElement("a");
//   a.href = url;
//   a.download = "employees.csv";
//   a.click();

//   URL.revokeObjectURL(url);
// };


//   const handleSaveEdit = () => {
//     setEmployees(prev =>
//       prev.map(emp => emp.id === editEmp.id ? editEmp : emp)
//     );
//     setEditEmp(null);
//   };

//   const handleDelete = (id) => {
//     setEmployees(prev =>
//       prev.map(emp =>
//         emp.id === id ? { ...emp, status: "Inactive" } : emp
//       )
//     );
//   };
//   const confirmDelete = () => {
//     setEmployees(prev => prev.filter(emp => emp.id !== deleteId));
//     setShowDeleteModal(false);
//     setDeleteId(null);

//     toast.success("Employee deleted successfully");
//   };


//   return (
//     <div className="emp-page">

//       {/* HEADER */}
//       <div className="emp-header">
//         <div>
//           <h2>Employee Management</h2>
//           <p className="sub-text">Manage and view employee information</p>
//         </div>

//         <div className="emp-actions">
//           <button className="btn-outline" onClick={exportEmployees}>
//            Export
//        </button>

//           <button className="btn-primary" onClick={() => setAddEmpOpen(true)}>
//             + Add Employee
//           </button>
//         </div>
//       </div>

      
//       <div className="emp-stats">
//         <div className="stat-card"><p>Total</p><h3>{employees.length}</h3></div>
//         <div className="stat-card"><p>Active</p><h3>{employees.filter(e=>e.status==="Active").length}</h3></div>
//         <div className="stat-card"><p>Inactive</p><h3>{employees.filter(e=>e.status==="Inactive").length}</h3></div>
//         <div className="stat-card"><p>Departments</p><h3>{new Set(employees.map(e=>e.department)).size}</h3></div>
//       </div>

     
//       <div className="filters">
//         <input
//           placeholder="Search by name, email or ID"
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//         />

//         <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
//           <option value="All">All Departments</option>
//           <option>IT</option>
//           <option>HR</option>
//           <option>Finance</option>
//         </select>

//         <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
//           <option value="All">All Status</option>
//           <option>Active</option>
//           <option>Inactive</option>
//         </select>
//       </div>

      
//       <div className="emp-table-card">
//         <table className="emp-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Department</th>
//               <th>Status</th>
//               <th>Joining Date</th>
//               <th>Contact</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
                                             
//           <tbody>
//             {filteredEmployees.map(emp => (
//               <tr key={emp.id}>
//                 <td className="emp-info">
//                   <div className="emp-avatar">{emp.avatar}</div>
//                   <div>
//                     <strong>{emp.name}</strong>
//                     <div className="muted">{emp.role} • {emp.id}</div>
//                   </div>
//                 </td>

//                 <td><span className="tag">{emp.department}</span></td>

//                 <td>
//                   <span className={`status ${emp.status === "Active" ? "active" : ""}`}>
//                     {emp.status}
//                   </span>
//                 </td>

//                 <td>{emp.joiningDate}</td>

//                 <td className="contact">
//                   <span>{emp.email}</span>
//                   <span>{emp.phone}</span>
//                 </td>

//                 <td className="actions">
//                   <button onClick={() => setViewEmp(emp)}>👁</button>
//                   <button onClick={() => setEditEmp({ ...emp })}>✏️</button>
//                   <button
//                    onClick={() => {
//                           setDeleteId(emp.id);
//                           setShowDeleteModal(true);
//                                             }}
//                                            >
//                                                🗑
//                                              </button>

//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

     
//       {viewEmp && (
//         <div className="emp-view-overlay">
//           <div className="emp-view-modal">
//             <button className="close-btn" onClick={() => setViewEmp(null)}>✕</button>
//             <h3>Employee Details</h3>

//             <div className="emp-view-grid">
//               <div>
//                 <p><strong>Name:</strong> {viewEmp.name}</p>
//                 <p><strong>Email:</strong> {viewEmp.email}</p>
//                 <p><strong>Phone:</strong> {viewEmp.phone}</p>
//               </div>
//               <div>
//                 <p><strong>ID:</strong> {viewEmp.id}</p>
//                 <p><strong>Department:</strong> {viewEmp.department}</p>
//                 <p><strong>Status:</strong> {viewEmp.status}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

    
//       {editEmp && (
//         <div className="emp-view-overlay">
//           <div className="emp-view-modal">
//             <button className="close-btn" onClick={() => setEditEmp(null)}>✕</button>
//             <h3>Edit Employee</h3>

//             <div className="emp-view-grid">
//               <input
//                 value={editEmp.name}
//                 onChange={e => setEditEmp({ ...editEmp, name: e.target.value })}
//               />
//               <input
//                 value={editEmp.email}
//                 onChange={e => setEditEmp({ ...editEmp, email: e.target.value })}
//               />
//             </div>

//             <div style={{ textAlign:"right", marginTop:20 }}>
//               <button className="btn-outline" onClick={() => setEditEmp(null)}>Cancel</button>
//               <button className="btn-primary" style={{marginLeft:10}} onClick={handleSaveEdit}>
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

     
//       {addEmpOpen && (
//         <div className="emp-view-overlay">
//           <div className="emp-view-modal">
//             <button className="close-btn" onClick={() => setAddEmpOpen(false)}>✕</button>
//             <h3>Add Employee</h3>

//             <div className="emp-view-grid">
//               <input placeholder="Name" value={newEmp.name} onChange={e=>setNewEmp({...newEmp,name:e.target.value})}/>
//               <input placeholder="Email" value={newEmp.email} onChange={e=>setNewEmp({...newEmp,email:e.target.value})}/>
//               <input placeholder="Phone" value={newEmp.phone} onChange={e=>setNewEmp({...newEmp,phone:e.target.value})}/>
//               <input placeholder="Department" value={newEmp.department} onChange={e=>setNewEmp({...newEmp,department:e.target.value})}/>
//               <input placeholder="Role" value={newEmp.role} onChange={e=>setNewEmp({...newEmp,role:e.target.value})}/>
//               <input type="date" value={newEmp.joiningDate} onChange={e=>setNewEmp({...newEmp,joiningDate:e.target.value})}/>
//             </div>

//             <div style={{ textAlign:"right", marginTop:20 }}>
//               <button className="btn-outline" onClick={() => setAddEmpOpen(false)}>Cancel</button>
//               <button className="btn-primary" style={{marginLeft:10}} onClick={handleAddEmployee}>
//                 Add Employee
//               </button>
//             </div>
//             {showDeleteModal && (
//   <div className="modal-overlay">
//     <div className="modal delete-modal">
//       <h3>Delete Employee</h3>
//       <p>Are you sure you want to delete this employee?</p>

//       <div className="modal-actions">
//         <button
//           className="btn-outline"
//           onClick={() => setShowDeleteModal(false)}
//         >
//           Cancel
//         </button>

//         <button
//           className="btn-danger"
//           onClick={confirmDelete}
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   </div>
// )}

//           </div>
//         </div>
//       )}

//     </div>
//   );
// };

// export default Employees;



























import "./Employees.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const STORAGE_KEY = "employees_data_v1";

const defaultEmployees = [
  { id:"EMP001", name:"Prem Yadav", role:"System Administrator", department:"IT", status:"Active", joiningDate:"15 Jan 2020", email:"prem@company.com", phone:"+91 9876543210", avatar:"PY"},
  { id:"EMP002", name:"Riya Sharma", role:"HR Manager", department:"HR", status:"Active", joiningDate:"10 Mar 2019", email:"riya@company.com", phone:"+91 9876543211", avatar:"RS"},
  { id:"EMP003", name:"Amit Verma", role:"Accountant", department:"Finance", status:"Active", joiningDate:"22 Jul 2021", email:"amit@company.com", phone:"+91 9876543212", avatar:"AV"},
  { id:"EMP004", name:"Neha Singh", role:"UI/UX Designer", department:"IT", status:"Inactive", joiningDate:"05 Feb 2018", email:"neha@company.com", phone:"+91 9876543213", avatar:"NS"},
  { id:"EMP005", name:"Rahul Mehta", role:"Backend Developer", department:"IT", status:"Active", joiningDate:"12 Dec 2022", email:"rahul@company.com", phone:"+91 9876543214", avatar:"RM"},
  { id:"EMP006", name:"Anjali Patel", role:"Recruiter", department:"HR", status:"Active", joiningDate:"18 Aug 2020", email:"anjali@company.com", phone:"+91 9876543215", avatar:"AP"},
  { id:"EMP007", name:"Vikas Kumar", role:"QA Engineer", department:"IT", status:"Active", joiningDate:"30 Jun 2019", email:"vikas@company.com", phone:"+91 9876543216", avatar:"VK"},
  { id:"EMP008", name:"Pooja Nair", role:"Finance Analyst", department:"Finance", status:"Inactive", joiningDate:"14 Apr 2017", email:"pooja@company.com", phone:"+91 9876543217", avatar:"PN"},
  { id:"EMP009", name:"Sandeep Joshi", role:"Project Manager", department:"IT", status:"Active", joiningDate:"09 Sep 2016", email:"sandeep@company.com", phone:"+91 9876543218", avatar:"SJ"},
  { id:"EMP010", name:"Kiran Rao", role:"Operations Executive", department:"HR", status:"Active", joiningDate:"01 Jan 2023", email:"kiran@company.com", phone:"+91 9876543219", avatar:"KR"},
];

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [viewEmp, setViewEmp] = useState(null);
  const [editEmp, setEditEmp] = useState(null);
  const [addEmpOpen, setAddEmpOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [newEmp, setNewEmp] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    role: "",
    status: "Active",
    joiningDate: "",
  });

  // Load Data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setEmployees(JSON.parse(saved));
    } else {
      setEmployees(defaultEmployees);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEmployees));
    }
  }, []);

  // Sync Data
  useEffect(() => {
    if (employees.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    }
  }, [employees]);

  const filteredEmployees = employees.filter(emp => {
    const s =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.id.toLowerCase().includes(search.toLowerCase());

    const d = deptFilter === "All" || emp.department === deptFilter;
    const st = statusFilter === "All" || emp.status === statusFilter;

    return s && d && st;
  });

  const handleAddEmployee = () => {
    if (!newEmp.name || !newEmp.email) {
        toast.error("Please fill required fields");
        return;
    }
    const id = `EMP${String(employees.length + 1).padStart(3, "0")}`;
    const avatar = newEmp.name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase();

    setEmployees([...employees, { ...newEmp, id, avatar }]);
    setAddEmpOpen(false);
    setNewEmp({
      name: "",
      email: "",
      phone: "",
      department: "",
      role: "",
      status: "Active",
      joiningDate: "",
    });
    toast.success("Employee added successfully");
  };

  const exportEmployees = () => {
    if (!employees.length) return;
    const headers = ["ID", "Name", "Email", "Phone", "Department", "Role", "Status", "Joining Date"];
    let csv = headers.join(",") + "\n";
    employees.forEach(emp => {
      csv += [emp.id, emp.name, emp.email, emp.phone, emp.department, emp.role, emp.status, emp.joiningDate].join(",") + "\n";
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveEdit = () => {
    setEmployees(prev =>
      prev.map(emp => emp.id === editEmp.id ? editEmp : emp)
    );
    setEditEmp(null);
    toast.success("Details updated");
  };

  const confirmDelete = () => {
    setEmployees(prev => prev.filter(emp => emp.id !== deleteId));
    setShowDeleteModal(false);
    setDeleteId(null);
    toast.success("Employee deleted successfully");
  };

  return (
    <div className="emp-page">
      {/* HEADER */}
      <div className="emp-header">
        <div>
          <h2>Employee Management</h2>
          <p className="sub-text">Manage and view employee information</p>
        </div>
        <div className="emp-actions">
          <button className="btn-outline" onClick={exportEmployees}>Export</button>
          <button className="btn-primary" onClick={() => setAddEmpOpen(true)}>+ Add Employee</button>
        </div>
      </div>

      {/* STATS */}
      <div className="emp-stats">
        <div className="stat-card"><p>Total</p><h3>{employees.length}</h3></div>
        <div className="stat-card"><p>Active</p><h3>{employees.filter(e => e.status === "Active").length}</h3></div>
        <div className="stat-card"><p>Inactive</p><h3>{employees.filter(e => e.status === "Inactive").length}</h3></div>
        <div className="stat-card"><p>Departments</p><h3>{new Set(employees.map(e => e.department)).size}</h3></div>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <input
          placeholder="Search by name, email or ID"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
          <option value="All">All Departments</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="emp-table-card">
        <table className="emp-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Status</th>
              <th>Joining Date</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td className="emp-info">
                  <div className="emp-avatar">{emp.avatar}</div>
                  <div>
                    <strong>{emp.name}</strong>
                    <div className="muted">{emp.role} • {emp.id}</div>
                  </div>
                </td>
                <td><span className="tag">{emp.department}</span></td>
                <td>
                  <span className={`status ${emp.status === "Active" ? "active" : ""}`}>
                    {emp.status}
                  </span>
                </td>
                <td>{emp.joiningDate}</td>
                <td className="contact">
                  <span>{emp.email}</span>
                  <span>{emp.phone}</span>
                </td>
                <td className="actions">
                  <button onClick={() => setViewEmp(emp)}>👁</button>
                  <button onClick={() => setEditEmp({ ...emp })}>✏️</button>
                  <button onClick={() => { setDeleteId(emp.id); setShowDeleteModal(true); }}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VIEW MODAL */}
      {viewEmp && (
        <div className="emp-view-overlay">
          <div className="emp-view-modal">
            <button className="close-btn" onClick={() => setViewEmp(null)}>✕</button>
            <h3>Employee Details</h3>
            <div className="emp-view-grid">
              <div>
                <p><strong>Name:</strong> {viewEmp.name}</p>
                <p><strong>Email:</strong> {viewEmp.email}</p>
                <p><strong>Phone:</strong> {viewEmp.phone}</p>
              </div>
              <div>
                <p><strong>ID:</strong> {viewEmp.id}</p>
                <p><strong>Department:</strong> {viewEmp.department}</p>
                <p><strong>Status:</strong> {viewEmp.status}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editEmp && (
        <div className="emp-view-overlay">
          <div className="emp-view-modal">
            <button className="close-btn" onClick={() => setEditEmp(null)}>✕</button>
            <h3>Edit Employee</h3>
            <div className="emp-view-grid">
              <input value={editEmp.name} onChange={e => setEditEmp({ ...editEmp, name: e.target.value })} placeholder="Name" />
              <input value={editEmp.email} onChange={e => setEditEmp({ ...editEmp, email: e.target.value })} placeholder="Email" />
            </div>
            <div style={{ textAlign: "right", marginTop: 20 }}>
              <button className="btn-outline" onClick={() => setEditEmp(null)}>Cancel</button>
              <button className="btn-primary" style={{ marginLeft: 10 }} onClick={handleSaveEdit}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* ADD MODAL */}
      {addEmpOpen && (
        <div className="emp-view-overlay">
          <div className="emp-view-modal">
            <button className="close-btn" onClick={() => setAddEmpOpen(false)}>✕</button>
            <h3>Add Employee</h3>
            <div className="emp-view-grid">
              <input placeholder="Name" value={newEmp.name} onChange={e => setNewEmp({ ...newEmp, name: e.target.value })} />
              <input placeholder="Email" value={newEmp.email} onChange={e => setNewEmp({ ...newEmp, email: e.target.value })} />
              <input placeholder="Phone" value={newEmp.phone} onChange={e => setNewEmp({ ...newEmp, phone: e.target.value })} />
              <input placeholder="Department" value={newEmp.department} onChange={e => setNewEmp({ ...newEmp, department: e.target.value })} />
              <input placeholder="Role" value={newEmp.role} onChange={e => setNewEmp({ ...newEmp, role: e.target.value })} />
              <input type="date" value={newEmp.joiningDate} onChange={e => setNewEmp({ ...newEmp, joiningDate: e.target.value })} />
            </div>
            <div style={{ textAlign: "right", marginTop: 20 }}>
              <button className="btn-outline" onClick={() => setAddEmpOpen(false)}>Cancel</button>
              <button className="btn-primary" style={{ marginLeft: 10 }} onClick={handleAddEmployee}>Add Employee</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL - Fix: Moved outside of Add Modal */}
      {showDeleteModal && (
        <div className="emp-view-overlay">
          <div className="emp-view-modal">
            <h3>Delete Employee</h3>
            <p>Are you sure you want to delete this employee? This action cannot be undone.</p>
            <div style={{ textAlign: "right", marginTop: 20 }}>
              <button className="btn-outline" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button 
                className="btn-primary" 
                style={{ marginLeft: 10, backgroundColor: "#dc3545", borderColor: "#dc3545" }} 
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;






















































