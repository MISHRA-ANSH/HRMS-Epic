// import "./LeaveManagement.css";


// const LeaveManagement = () => {
//   const leaveStats = [
//     { title: "Casual Leave", days: 12 },
//     { title: "Sick Leave", days: 10 },
//     { title: "Vacation Leave", days: 21 },
//     { title: "Personal Leave", days: 5 },
//   ];

//   const leaveRequests = [
//     {
//       employee: "Alia Bhatt",
//       type: "Sick",
//       from: "01/01/2026",
//       to: "05/01/2026",
//       days: 5,
//       status: "Pending",
//       appliedDate: "28/12/2025",
//     },
//     {
//       employee: "Tara Sutaria ",
//       type: "Vacation",
//       from: "03/01/2026",
//       to: "06/02/2026",
//       days: 2,
//       status: "Approved",
//       appliedDate: "29/12/2025",
//     },
//   ];

//   return (
//     <div className="leave-page">

//       {/* Header */}
//       <div className="leave-header">
//         <div>
//           <h2>Leave Management</h2>
//           <p className="sub-text">
//             Apply for leave and track your requests
//           </p>
//         </div>

//         <button className="btn-primary">
//           + Apply Leave
//         </button>
//       </div>

//       {/* Leave Cards */}
//       <div className="leave-cards">
//         {leaveStats.map((item, index) => (
//           <div className="leave-card" key={index}>
//             <div>
//               <p className="leave-title">{item.title}</p>
//               <h3>{item.days}</h3>
//               <span className="muted">days available</span>
//             </div>
//             <div className="calendar-icon">📅</div>
//           </div>
//         ))}
//       </div>

//       <div className="leave-table-card">
//         <h4>Leave Requests</h4>
//         <p className="sub-text">
//           Manage leave requests from your team
//         </p>

//         <table className="leave-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Type</th>
//               <th>Period</th>
//               <th>Days</th>
//               <th>Status</th>
//               <th>Applied Date</th>
//               <th className="center">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {leaveRequests.map((leave, index) => (
//               <tr key={index}>
//                 <td><strong>{leave.employee}</strong></td>

//                 <td>
//                   <span className="tag">{leave.type}</span>
//                 </td>

//                 <td>
//                   {leave.from}
//                   <br />
//                   <span className="muted">to {leave.to}</span>
//                 </td>

//                 <td>{leave.days}</td>

//                 <td>
//                   <span
//                     className={`status ${
//                       leave.status === "Approved"
//                         ? "approved"
//                         : "pending"
//                     }`}
//                   >
//                     {leave.status}
//                   </span>
//                 </td>

//                 <td>{leave.appliedDate}</td>

//                 <td className="center actions">
//                   <button title="Approve">✅</button>
//                   <button title="Reject">❌</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="leave-policy-card">
//         <div className="policy-left">
//           <h4>Leave Policy</h4>
//           <p className="sub-text">
//             Company leave policies and guidelines
//           </p>

//           <div className="policy-item">
//             <span>Casual Leave</span>
//             <span className="pill">12 days/year</span>
//           </div>
//           <div className="policy-item">
//             <span>Sick Leave</span>
//             <span className="pill">10 days/year</span>
//           </div>
//           <div className="policy-item">
//             <span>Vacation</span>
//             <span className="pill">21 days/year</span>
//           </div>
//           <div className="policy-item">
//             <span>Maternity Leave</span>
//             <span className="pill">As per policy</span>
//           </div>
//           <div className="policy-item">
//             <span>Personal Leave</span>
//             <span className="pill">5 days/year</span>
//           </div>
//         </div>

//         <div className="policy-right">
//           <h4>Important Notes</h4>
//           <ul>
//             <li>Leave requests must be submitted at least 2 days in advance</li>
//             <li>Sick leave requires medical certificate for more than 3 days</li>
//             <li>Vacation leave requires manager approval</li>
//             <li>Unused casual leave can be carried forward up to 5 days</li>
//             <li>Maternity leave is as per company policy</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeaveManagement;





























// import "./LeaveManagement.css";
// import { useEffect, useState } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const LeaveManagement = () => {

//   const leaveStats = [
//     { title: "Casual Leave", days: 12 },
//     { title: "Sick Leave", days: 10 },
//     { title: "Vacation Leave", days: 21 },
//     { title: "Personal Leave", days: 5 },
//   ];

//   const [leaveRequests, setLeaveRequests] = useState([]);
//   const [openForm, setOpenForm] = useState(false);

//   const [formData, setFormData] = useState({
//     employee: "",
//     type: "",
//     from: "",
//     to: "",
//     reason: "",
//   });

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("leaveRequests")) || [];
//     setLeaveRequests(saved);
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));
//   }, [leaveRequests]);

//   const handleSubmit = () => {
//     if (
//       !formData.employee ||
//       !formData.type ||
//       !formData.from ||
//       !formData.to
//     ) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     const newLeave = {
//       id: Date.now(),
//       employee: formData.employee,
//       type: formData.type,
//       from: formData.from,
//       to: formData.to,
//       days:
//         (new Date(formData.to) - new Date(formData.from)) /
//           (1000 * 60 * 60 * 24) +
//         1,
//       status: "Pending",
//       appliedDate: new Date().toLocaleDateString(),
//       reason: formData.reason,
//     };

//     setLeaveRequests([...leaveRequests, newLeave]);
//     toast.success("Leave applied successfully");

//     setFormData({
//       employee: "",
//       type: "",
//       from: "",
//       to: "",
//       reason: "",
//     });
//     setOpenForm(false);
//   };

//   const handleAction = (id, action) => {
//     const emp = leaveRequests.find(l => l.id === id)?.employee;
//     setLeaveRequests(leaveRequests.filter(l => l.id !== id));
//     toast.success(`Leave ${action} for ${emp}`);
//   };

//   return (
//     <div className="leave-page">
//       <ToastContainer position="top-right" autoClose={2000} />

//       <div className="leave-header">
//         <div>
//           <h2>Leave Management</h2>
//           <p className="sub-text">Apply for leave and track your requests</p>
//         </div>

//         <button className="btn-primary" onClick={() => setOpenForm(true)}>
//           + Apply Leave
//         </button>
//       </div>

//       <div className="leave-cards">
//         {leaveStats.map((item, i) => (
//           <div className="leave-card" key={i}>
//             <div>
//               <p className="leave-title">{item.title}</p>
//               <h3>{item.days}</h3>
//               <span className="muted">days available</span>
//             </div>
//             <div className="calendar-icon">📅</div>
//           </div>
//         ))}
//       </div>

//       {openForm && (
//         <div className="modal-overlay">
//           <div className="modal">
//             <h3>Apply Leave</h3>

//             <input
//               type="text"
//               placeholder="Employee Name"
//               value={formData.employee}
//               onChange={(e) =>
//                 setFormData({ ...formData, employee: e.target.value })
//               }
//             />

//             <select
//               value={formData.type}
//               onChange={(e) =>
//                 setFormData({ ...formData, type: e.target.value })
//               }
//             >
//               <option value="">Select Leave Type</option>
//               <option>Casual</option>
//               <option>Sick</option>
//               <option>Vacation</option>
//               <option>Personal</option>
//             </select>

//             <input
//               type="date"
//               value={formData.from}
//               onChange={(e) =>
//                 setFormData({ ...formData, from: e.target.value })
//               }
//             />

//             <input
//               type="date"
//               value={formData.to}
//               onChange={(e) =>
//                 setFormData({ ...formData, to: e.target.value })
//               }
//             />

//             <textarea
//               placeholder="Reason"
//               value={formData.reason}
//               onChange={(e) =>
//                 setFormData({ ...formData, reason: e.target.value })
//               }
//             />

//             <div className="modal-actions">
//               <button className="btn-outline" onClick={() => setOpenForm(false)}>
//                 Cancel
//               </button>
//               <button className="btn-primary" onClick={handleSubmit}>
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="leave-table-card">
//         <h4>Leave Requests</h4>
//         <p className="sub-text">Manage leave requests from your team</p>

//         <table className="leave-table">
//           <thead>
//             <tr>
//               <th>Employee</th>
//               <th>Type</th>
//               <th>Period</th>
//               <th>Status</th>
//               <th>Applied</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {leaveRequests.length === 0 && (
//               <tr>
//                 <td colSpan="6" style={{ textAlign: "center" }}>
//                   No leave requests
//                 </td>
//               </tr>
//             )}

//             {leaveRequests.map((leave) => (
//               <tr key={leave.id}>
//                 <td>{leave.employee}</td>
//                 <td><span className="tag">{leave.type}</span></td>
//                 <td>
//                   {leave.from}
//                   <br />
//                   <span className="muted">to {leave.to}</span>
//                 </td>
//                 <td><span className="status pending">Pending</span></td>
//                 <td>{leave.appliedDate}</td>
//                 <td className="actionsss">
//                   <button onClick={() => handleAction(leave.id, "approved")}>✅</button>
//                   <button onClick={() => handleAction(leave.id, "rejected")}>❌</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       <div className="leave-policy-card">
//         <div className="policy-left">
//           <h4>Leave Policy</h4>
//           <p className="sub-text">Company leave policies and guidelines</p>

//           <div className="policy-item"><span>Casual Leave</span><span className="pill">12 days/year</span></div>
//           <div className="policy-item"><span>Sick Leave</span><span className="pill">10 days/year</span></div>
//           <div className="policy-item"><span>Vacation</span><span className="pill">21 days/year</span></div>
//           <div className="policy-item"><span>Personal Leave</span><span className="pill">5 days/year</span></div>
//         </div>

//         <div className="policy-right">
//           <h4>Important Notes</h4>
//           <ul>
//             <li>Submit leave at least 2 days in advance</li>
//             <li>Sick leave needs certificate for 3+ days</li>
//             <li>Vacation requires manager approval</li>
//             <li>Unused casual leave carry forward max 5 days</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeaveManagement;
































import "./LeaveManagement.css";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LeaveManagement = () => {
  const leaveStats = [
    { title: "Casual Leave", days: 12 },
    { title: "Sick Leave", days: 10 },
    { title: "Vacation Leave", days: 21 },
    { title: "Personal Leave", days: 5 },
  ];

  const [leaveRequests, setLeaveRequests] = useState([]);
  const [leaveHistory, setLeaveHistory] = useState([]); 
  const [openForm, setOpenForm] = useState(false);
  const [openActivity, setOpenActivity] = useState(false);
  const [viewLeave, setViewLeave] = useState(null); // ✅ Naya state Reason dekhne ke liye

  const [formData, setFormData] = useState({
    employee: "",
    type: "",
    from: "",
    to: "",
    reason: "",
  });

  useEffect(() => {
    const savedRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
    const savedHistory = JSON.parse(localStorage.getItem("leaveHistory")) || [];
    setLeaveRequests(savedRequests);
    setLeaveHistory(savedHistory);
  }, []);

  useEffect(() => {
    localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));
    localStorage.setItem("leaveHistory", JSON.stringify(leaveHistory));
  }, [leaveRequests, leaveHistory]);

  const handleSubmit = () => {
    if (!formData.employee || !formData.type || !formData.from || !formData.to || !formData.reason) {
      toast.error("Please fill all fields including Reason");
      return;
    }

    const newLeave = {
      id: Date.now(),
      employee: formData.employee,
      type: formData.type,
      from: formData.from,
      to: formData.to,
      days: (new Date(formData.to) - new Date(formData.from)) / (1000 * 60 * 60 * 24) + 1,
      status: "Pending",
      appliedDate: new Date().toLocaleDateString(),
      reason: formData.reason,
    };

    setLeaveRequests([...leaveRequests, newLeave]);
    toast.success("Leave applied successfully");
    setFormData({ employee: "", type: "", from: "", to: "", reason: "" });
    setOpenForm(false);
  };

  const handleAction = (leaveItem, action) => {
    const updatedItem = { 
      ...leaveItem, 
      status: action === "approved" ? "Approved" : "Rejected",
      actionDate: new Date().toLocaleString() 
    };
    
    setLeaveHistory([updatedItem, ...leaveHistory]);
    setLeaveRequests(leaveRequests.filter((l) => l.id !== leaveItem.id));
    setViewLeave(null); // Modal band kar do agar khula ho
    toast.info(`Leave ${action} for ${leaveItem.employee}`);
  };

  return (
    <div className="leave-page">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* HEADER */}
      <div className="leave-header">
        <div>
          <h2>Leave Management</h2>
          <p className="sub-text">Apply for leave and track your requests</p>
        </div>
        <div className="header-btns">
          <button className="btn-outline" onClick={() => setOpenActivity(true)} style={{marginRight: '10px'}}>
             📜 Activity Log
          </button>
          <button className="btn-primary" onClick={() => setOpenForm(true)}>
            + Apply Leave
          </button>
        </div>
      </div>

      {/* LEAVE STATS */}
      <div className="leave-cards">
        {leaveStats.map((item, i) => (
          <div className="leave-card" key={i}>
            <div><p className="leave-title">{item.title}</p><h3>{item.days}</h3><span className="muted">days available</span></div>
            <div className="calendar-icon">📅</div>
          </div>
        ))}
      </div>

      {/* 1. APPLY LEAVE FORM MODAL */}
      {openForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Apply Leave</h3>
            <input type="text" placeholder="Employee Name" value={formData.employee} onChange={(e) => setFormData({ ...formData, employee: e.target.value })} />
            <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
              <option value="">Select Leave Type</option>
              <option>Casual</option>
              <option>Sick</option>
              <option>Vacation</option>
              <option>Personal</option>
            </select>
            <div style={{display:'flex', gap:'10px'}}>
                <input type="date" value={formData.from} onChange={(e) => setFormData({ ...formData, from: e.target.value })} />
                <input type="date" value={formData.to} onChange={(e) => setFormData({ ...formData, to: e.target.value })} />
            </div>
            <textarea placeholder="Write reason for leave..." value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} />
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => setOpenForm(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmit}>Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ✅ VIEW DETAILS MODAL (IDEA 3) */}
      {viewLeave && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <h3>Leave Request Details</h3>
              <button onClick={() => setViewLeave(null)} style={{ background: 'none', border: 'none', cursor:'pointer' }}>✕</button>
            </div>
            <div className="view-details-content">
              <p><strong>Employee:</strong> {viewLeave.employee}</p>
              <p><strong>Type:</strong> {viewLeave.type}</p>
              <p><strong>Duration:</strong> {viewLeave.from} to {viewLeave.to} ({viewLeave.days} Days)</p>
              <hr style={{margin: '15px 0', opacity: '0.2'}} />
              <p><strong>Reason:</strong></p>
              <div style={{ background: '#f9f9f9', padding: '10px', borderRadius: '5px', marginTop: '5px', fontStyle: 'italic' }}>
                "{viewLeave.reason}"
              </div>
            </div>
            <div className="modal-actions" style={{marginTop: '20px'}}>
              <button className="btn-outline" onClick={() => handleAction(viewLeave, "rejected")} style={{borderColor: '#dc3545', color: '#dc3545'}}>Reject ❌</button>
              <button className="btn-primary" onClick={() => handleAction(viewLeave, "approved")}>Approve ✅</button>
            </div>
          </div>
        </div>
      )}

      {/* 3. ACTIVITY LOG MODAL */}
      {openActivity && (
        <div className="modal-overlay">
          <div className="modal activity-modal" style={{ maxWidth: '800px', width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h3>Recent Activity History</h3>
              <button onClick={() => setOpenActivity(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              <table className="leave-table">
                <thead>
                  <tr><th>Employee</th><th>Type</th><th>Status</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {leaveHistory.map((item) => (
                    <tr key={item.id}>
                      <td>{item.employee}</td><td>{item.type}</td>
                      <td><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></td>
                      <td className="muted" style={{fontSize: '11px'}}>{item.actionDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="modal-actions">
              <button className="btn-outline" onClick={() => { if(window.confirm("Clear all history?")) setLeaveHistory([]) }}>Clear All</button>
              <button className="btn-primary" onClick={() => setOpenActivity(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* PENDING TABLE */}
      <div className="leave-table-card">
        <h4>Pending Leave Requests</h4>
        <table className="leave-table">
          <thead>
            <tr><th>Employee</th><th>Type</th><th>Period</th><th>Status</th><th>Applied</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {leaveRequests.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: "center" }}>No pending requests</td></tr>
            ) : (
              leaveRequests.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.employee}</td>
                  <td><span className="tag">{leave.type}</span></td>
                  <td>{leave.from} <br /><span className="muted">to {leave.to}</span></td>
                  <td><span className="status pending">Pending</span></td>
                  <td>{leave.appliedDate}</td>
                  <td className="actionsss">
                    {/* ✅ View Reason Button */}
                    <button title="View Reason" onClick={() => setViewLeave(leave)}>👁</button>
                    <button title="Approve" onClick={() => handleAction(leave, "approved")}>✅</button>
                    <button title="Reject" onClick={() => handleAction(leave, "rejected")}>❌</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* LEAVE POLICY SECTION */}
      <div className="leave-policy-card">
        <div className="policy-left">
          <h4>Leave Policy</h4>
          <p className="sub-text">Company leave policies and guidelines</p>
          <div className="policy-item"><span>Casual Leave</span><span className="pill">12 days/year</span></div>
          <div className="policy-item"><span>Sick Leave</span><span className="pill">10 days/year</span></div>
          <div className="policy-item"><span>Vacation</span><span className="pill">21 days/year</span></div>
          <div className="policy-item"><span>Personal Leave</span><span className="pill">5 days/year</span></div>
        </div>
        <div className="policy-right">
          <h4>Important Notes</h4>
          <ul>
            <li>Submit leave at least 2 days in advance</li>
            <li>Sick leave needs certificate for 3+ days</li>
            <li>Vacation requires manager approval</li>
            <li>Unused casual leave carry forward max 5 days</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LeaveManagement;

