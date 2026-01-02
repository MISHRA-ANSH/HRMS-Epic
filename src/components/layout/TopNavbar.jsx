// import "./TopNavbar.css";
// import { useNavigate } from "react-router-dom";


// const TopNavbar = () => {
//   const navigate = useNavigate();
//   return (
//     <header className="topbar">
//       <div className="left">
//         ☰
//         <input
//           type="text"
//           placeholder="Search employees, departments..."
//         />
//       </div>

//       <div className="right">
//         🌙

//          <span className="badgee"></span>
//         🔔
          
//            <div
//              className="dropdown-item"
//              onClick={() => navigate("/profile")}
//             >
//             AM
//               </div>
        
//       </div>
//     </header>
//   );
// };

// export default TopNavbar;


// import "./TopNavbar.css";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const TopNavbar = () => {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <header className="topbar">
//       <div className="left">
//         <span className="menu-icon">☰</span>

//         <input
//           type="text"
//           placeholder="Search employees, departments..."
//         />
//       </div>

//       <div className="right">
//         <span className="icon">🌙</span>

//         <span className="badgee"></span>

//         <span className="icon">🔔</span>

//         <div className="avatar-wrapper">
//           <div
//             className="avatar"
//             onClick={() => setOpen((prev) => !prev)}
//           >
//             AM
//           </div>

//           {open && (
//             <div className="profile-dropdown">
//               <div className="profile-info">
//                 <strong>Ansh Admin</strong>
//                 <p>admin@company.com</p>
//                 <span className="role-badge">ADMIN</span>
//               </div>

//               <div
//                 className="dropdown-item"
//                 onClick={() => {
//                   setOpen(false);
//                   navigate("/profile");
//                 }}
//               >
//                 👤 <span>Profile</span>
//               </div>

//               <div
//                 className="dropdown-item"
//                 onClick={() => {
//                   setOpen(false);
//                   navigate("/settings");
//                 }}
//               >
//                 ⚙ <span>Settings</span>
//               </div>

//               <div className="dropdown-item logout">
//                 🚪 <span>Logout</span>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default TopNavbar;



// import "./TopNavbar.css";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const TopNavbar = () => {
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [notifyOpen, setNotifyOpen] = useState(false);
//   const navigate = useNavigate();

//   return (
//     <header className="topbar">
//       {/* LEFT */}
//       <div className="left">
//         <span className="menu-icon">☰</span>

//         <input
//           type="text"
//           placeholder="Search employees, departments..."
//         />
//       </div>

//       {/* RIGHT */}
//       <div className="right">
//         <span className="icon">🌙</span>

//         {/* NOTIFICATION */}
//         <div className="notification-wrapper">
//           <span
//             className="icon"
//             onClick={() => {
//               setNotifyOpen((p) => !p);
//               setProfileOpen(false);
//             }}
//           >
//             🔔
//             <span className="notify-badge">2</span>
//           </span>

//           {notifyOpen && (
//             <div className="notification-dropdown">
//               <div className="notify-header">
//                 <span>Notifications</span>
//                 <button>Mark all read</button>
//               </div>

//               <div className="notify-item unread">
//                 <p>New leave request from Alice Employee</p>
//                 <span>5 min ago</span>
//               </div>

//               <div className="notify-item unread">
//                 <p>Payroll processing completed</p>
//                 <span>1 hour ago</span>
//               </div>

//               <div className="notify-item">
//                 <p>Monthly report is ready</p>
//                 <span>2 hours ago</span>
//               </div>

//               <div className="notify-footer">
//                 View all notifications
//               </div>
//             </div>
//           )}
//         </div>

//         {/* AVATAR */}
//         <div className="avatar-wrapper">
//           <div
//             className="avatar"
//             onClick={() => {
//               setProfileOpen((p) => !p);
//               setNotifyOpen(false);
//             }}
//           >
//             AM
//           </div>

//           {profileOpen && (
//             <div className="profile-dropdown">
//               <div className="profile-info">
//                 <strong>Ansh Admin</strong>
//                 <p>admin@company.com</p>
//                 <span className="role-badge">ADMIN</span>
//               </div>

//               <div
//                 className="dropdown-item"
//                 onClick={() => {
//                   setProfileOpen(false);
//                   navigate("/profile");
//                 }}
//               >
//                 👤 <span>Profile</span>
//               </div>

//               <div
//                 className="dropdown-item"
//                 onClick={() => {
//                   setProfileOpen(false);
//                   navigate("/settings");
//                 }}
//               >
//                 ⚙ <span>Settings</span>
//               </div>

//               <div className="dropdown-item logout">
//                 🚪 <span>Logout</span>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default TopNavbar;























import "./TopNavbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const TopNavbar = ({ darkMode, setDarkMode }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="left">
        <span className="menu-icon">☰</span>
        <input type="text" placeholder="Search employees, departments..." />
      </div>

      <div className="right">
        {/* THEME TOGGLE BUTTON */}
        <span className="icon theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </span>

        {/* NOTIFICATION */}
        <div className="notification-wrapper">
          <span className="icon" onClick={() => { setNotifyOpen(!notifyOpen); setProfileOpen(false); }}>
            🔔 <span className="notify-badge">2</span>
          </span>
          {notifyOpen && (
            <div className="notification-dropdown">
              <div className="notify-header"><span>Notifications</span><button>Mark all read</button></div>
              <div className="notify-item unread"><p>New leave request</p><span>5 min ago</span></div>
              <div className="notify-footer">View all</div>
            </div>
          )}
        </div>

        {/* PROFILE */}
        <div className="avatar-wrapper">
          <div className="avatar" onClick={() => { setProfileOpen(!profileOpen); setNotifyOpen(false); }}>AM</div>
          {profileOpen && (
            <div className="profile-dropdown">
              <div className="profile-info"><strong>Ansh Admin</strong><p>admin@company.com</p></div>
              <div className="dropdown-item" onClick={() => { setProfileOpen(false); navigate("/profile"); }}>👤 Profile</div>
              <div className="dropdown-item logout">🚪 Logout</div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;