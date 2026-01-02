import { useParams } from "react-router-dom";

const EmployeeView = () => {
  const { id } = useParams();
  const employees = JSON.parse(localStorage.getItem("employees"));
  const emp = employees.find((e) => e.id === id);

  return (
    <div>
      <h2>{emp.name}</h2>
      <p>ID: {emp.id}</p>
      <p>Email: {emp.email}</p>
      <p>Department: {emp.department}</p>
      <p>Status: {emp.status}</p>
      <p>Role: {emp.role}</p>
    </div>
  );
};

export default EmployeeView;
