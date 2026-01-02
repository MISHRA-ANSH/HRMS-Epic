import "./Payroll.css";

const Payroll = () => {
  return (
    <div className="payroll-page">

      <div className="payroll-header">
        <div>
          <h2>Payroll Management</h2>
          <p className="sub-text">
            Manage employee salaries and payroll processing
          </p>
        </div>

        <div className="header-actions">
          <select>
            <option>December</option>
            <option>November</option>
            <option>October</option>
            <option>September</option>
            <option>August</option>
            <option>July</option>
            <option>June</option>
            <option>May</option>
            <option>April</option>
            <option>May</option>
            <option>February</option>
            <option>January</option>
          </select>

          <select>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
            <option>2021</option>
            <option>2020</option>
          </select>

          <button className="btn-primary">Process Payroll</button>
        </div>
      </div>

      <div className="payroll-statts">
        <div className="statt-card">
          <p>Total Payroll</p>
          <h3>4,25,000</h3>
          <span className="green">+2.5% from last month</span>
        </div>

        <div className="statt-card">
          <p>Employees</p>
          <h3>5</h3>
          <span className="muted">4 processed</span>
        </div>

        <div className="statt-card">
          <p>Avg Salary</p>
          <h3>75,000</h3>
          <span className="muted">per employee</span>
        </div>

        <div className="statt-card">
          <p>Net Payroll</p>
          <h3>₹3,82,500</h3>
          <span className="muted">after deductions</span>
        </div>
      </div>

      <div className="payroll-middle">

        <div className="ccard">
          <h4>Payroll Breakdown – December 2025</h4>
          <p className="sub-text">
            Detailed salary components overview
          </p>

          <div className="section">
            <h5 className="green">Earnings</h5>

            <div className="row">
              <span>Basic Salary</span>
              <span>2,80,000</span>
            </div>
            
          
            <div className="row">
              <span>Allowances</span>
              <span>85,000</span>
            </div>

            <div className="row">
              <span>Overtime</span>
              <span>15,000</span>
            </div>

            <div className="row">
              <span>Bonus</span>
              <span>45,000</span>
            </div>

            <div className="total positive">
              <span>Gross Salary</span>
              <span>4,25,000</span>
            </div>
          </div>

          <div className="section">
            <h5 className="red">Deductions</h5>

            <div className="row">
              <span>Income Tax</span>
              <span>32,000</span>
            </div>

            <div className="row">
              <span>Health Insurance</span>
              <span>8,500</span>
            </div>

            <div className="row">
              <span>Provident Fund</span>
              <span>2,000</span>
            </div>

            <div className="total negative">
              <span>Total Deductions</span>
              <span>42,500</span>
            </div>
          </div>

          <div className="net-salary">
            <span>Net Salary</span>
            <span>3,82,500</span>
          </div>
        </div>

        <div className="card">
          <h4>Quick Actions</h4>
          <p className="sub-text">Payroll management tools</p>

          <button className="action-btn">Generate Payslips</button>
          <button className="action-btn">Export Report</button>
          <button className="action-btn">Tax Calculator</button>
          <button className="action-btn">Payroll Calendar</button>
          <button className="action-btn">Salary Reviews</button>
        </div>

      </div>

      <div className="card">
        <h4>Employee Payroll Details</h4>
        <p className="sub-text">
          Individual employee salary information for December 2025
        </p>

        <table className="payroll-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Basic</th>
              <th>Allowances</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
             <tr>
              <td>
                <strong>Prem Verma</strong>
                <div className="muted">EMP001</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>


             <tr>
              <td>
                <strong>Amit Verma</strong>
                <div className="muted">EMP002</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>


             <tr>
              <td>
                <strong>Riya Sharma</strong>
                <div className="muted">EMP003</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>




             <tr>
              <td>
                <strong>Neha Singh</strong>
                <div className="muted">EMP004</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>







             <tr>
              <td>
                <strong>Amit Verma</strong>
                <div className="muted">EMP005</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>











            <tr>
              <td>
                <strong>Amit Chaurasiya</strong>
                <div className="muted">EMP006</div>
              </td>
              <td><span className="tag">IT</span></td>
              <td>52,500</td>
              <td>15,000</td>
              <td>7,500</td>
              <td>67,500</td>
              <td><span className="status draft">draft</span></td>
              <td>👁 ⬇</td>
            </tr>

            <tr>
              <td>
                <strong>Simran Shivhare</strong>
                <div className="muted">EMP007</div>
              </td>
              <td><span className="tag">Engineering</span></td>
              <td>70,000</td>
              <td>5,000</td>
              <td>8,000</td>
              <td>67,000</td>
              <td><span className="status paid">paid</span></td>
              <td>👁 ⬇</td>
            </tr>
            

            
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Payroll;



