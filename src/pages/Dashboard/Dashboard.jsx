import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">

      {/* Welcome Banner */}
      <div className="dashboard-banner">
        <h2>Good Afternoon, Ansh Mishra..!</h2>
        <p>Here's what's happening in your organization today</p>
      </div>

      {/* Top Stats */}
      <div className="dashboard-stats">
        <div className="stat-box">
          <div className="stat-title">Total Employees</div>
          <div className="stat-value">156</div>
          <span className="stat-positive">+2% from last month</span>
        </div>

        <div className="stat-box">
          <div className="stat-title">Present Today</div>
          <div className="stat-value">142</div>
          <div className="attendance-bar">
            <span style={{ width: "90%" }}></span>
          </div>
          <small>8 employees on leave</small>
        </div>                                                                                            
               
        <div className="stat-box">
          <div className="stat-title">Monthly Payroll</div>
          <div className="stat-value">450,000</div>
          <span className="stat-negative">-1.2% from last month</span>
        </div>

        <div className="stat-box">
          <div className="stat-title">Pending Approvals</div>
          <div className="stat-value">12</div>
          <small>require attention</small>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="dashboard-bottom">
        <div className="card">
          <h4>Recent Activities</h4>

          <div className="activity">
            <span className="dot yellow"></span>
            Alice Employee applied for vacation leave
            <span className="badge pending">pending</span>
          </div>

          <div className="activity">
            <span className="dot green"></span>
            Mike Manager checked in at Office
            <span className="badge success">success</span>
          </div>
        </div>

        <div className="card">
          <h4>Upcoming Events</h4>

          <div className="event">
            Team Meeting
            <small>2024-12-15 at 10:00 AM</small>
          </div>

          <div className="event">
            Manzar Sir Birthday
            <small>2024-12-20</small>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
