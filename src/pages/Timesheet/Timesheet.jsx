import "./Timesheet.css";

const Timesheet = () => {
  return (
    <div className="timesheet-page">

      
      <div className="timesheet-header">
        <div>
          <h2>Timesheet</h2>
          <p className="sub-text">
            Track your time and manage timesheet entries
          </p>
        </div>

        <button className="btn-outline">
          + Manual Entry
        </button>
      </div>

      
      <div className="card large center">
        <div className="card-title">
          <span>⏱</span>
          <strong>Current Timer</strong>
        </div>

        <div className="timer-content">
          <div className="clock-icon">🕒</div>
          <p className="muted">No active timer</p>

          <button className="btn-primary">
            ▶ Start Timer
          </button>
        </div>
      </div>

      
      <div className="card">
        <div className="card-title">
          <span>📅</span>
          <strong>This Week's Summary</strong>
        </div>
      </div>

     
      <div className="card">
        <h4>Timesheet Entries</h4>
        <p className="sub-text">
          Your recent timesheet entries and their approval status
        </p>

        <table className="timesheet-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Total Hours</th>
              <th>Sessions</th>
              <th>Status</th>
              <th className="center">Actions</th>
            </tr>
          </thead>

          <tbody>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Timesheet;
