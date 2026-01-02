import "./Settings.css";

const Settings = () => {
  return (
    <div className="settings-page">

      {/* HEADER */}
      <div className="settings-header">
        <h2>Settings</h2>
        <p className="sub-text">
          Manage your profile, roles, and system preferences
        </p>
      </div>

      <div className="card">
        <h4>Profile Information</h4>
        <p className="sub-text">Update your personal details</p>

        <div className="form-grid">
          <div>
            <label>Full Name</label>
            <input type="text" placeholder="Ansh Mishra" />
          </div>

          <div>
            <label>Email</label>
            <input type="email" placeholder="admin@company.com" />
          </div>

          <div>
            <label>Phone</label>
            <input type="text" placeholder="+91 9876543210" />
          </div>

          <div>
            <label>Designation</label>
            <input type="text" placeholder="System Administrator" />
          </div>
        </div>

        <button className="btn-primary">Save Profile</button>
      </div>

      <div className="card">
        <h4>Role & Permissions</h4>
        <p className="sub-text">Manage access levels</p>

        <div className="permission-row">
          <span>Dashboard Access</span>
          <input type="checkbox" defaultChecked />
        </div>

        <div className="permission-row">
          <span>Employee Management</span>
          <input type="checkbox" defaultChecked />
        </div>

        <div className="permission-row">
          <span>Attendance & Timesheet</span>
          <input type="checkbox" />
        </div>

        <div className="permission-row">
          <span>Payroll Management</span>
          <input type="checkbox" />
        </div>

        <div className="permission-row">
          <span>Settings Access</span>
          <input type="checkbox" defaultChecked />
        </div>
      </div>

      {/* SYSTEM PREFERENCES */}
      <div className="card">
        <h4>System Preferences</h4>
        <p className="sub-text">Customize your experience</p>

        <div className="form-grid">
          <div>
            <label>Theme</label>
            <select>
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>

          <div>
            <label>Language</label>
            <select>
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          <div>
            <label>Time Zone</label>
            <select>
              <option>IST (India)</option>
              <option>GMT</option>
            </select>
          </div>

          <div>
            <label>Date Format</label>
            <select>
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
            </select>
          </div>
        </div>

        <button className="btn-outline">Save Preferences</button>
      </div>

    </div>
  );
};

export default Settings;
