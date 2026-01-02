import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

const EmployeeEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const employees = JSON.parse(localStorage.getItem("employees"));
  const emp = employees.find((e) => e.id === id);

  const [form, setForm] = useState(emp);

  const save = () => {
    const updated = employees.map((e) =>
      e.id === id ? form : e
    );
    localStorage.setItem("employees", JSON.stringify(updated));
    navigate("/employees");
  };

  return (
    <div>
      <h2>Edit Employee</h2>

      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>

      <button onClick={save}>Save</button>
    </div>
  );
};

export default EmployeeEdit;




































































