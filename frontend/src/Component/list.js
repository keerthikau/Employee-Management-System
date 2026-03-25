
import axios from 'axios';
import { useEffect, useState } from 'react';
import {Link,useNavigate} from 'react-router-dom';
function List(){
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = () => {
    axios.get('http://localhost:6575/Emp/api/getvalue')
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  };

  const deleteEmployee = (empId) => {
    if(window.confirm("Are you sure you want to delete this employee?")) {
      axios.delete(`http://localhost:6575/Emp/api/delete/${empId}`)
        .then(() => {
          alert("Employee deleted successfully!");
          loadEmployees();
        })
        .catch(err => {
          alert("Error deleting employee.");
          console.error(err);
        });
    }
  };

  return (
    <div className="container mt-4">
      <h2>Employee List</h2>
      <Link to="/add" className="btn btn-primary mb-3">Add Employee</Link>
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>EmpID</th>
            <th>Name</th>
            <th>Salary</th>
            <th>Gender</th>
            <th>Experience</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.empId}>
              <td>{emp.empId}</td>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
              <td>{emp.gender}</td>
              <td>{emp.exp}</td>

              <td>
                <button className="btn btn-info btn-sm me-2" onClick={() => navigate(`/get/${emp.empId}`)}>View</button>
                <button className="btn btn-warning btn-sm me-2" onClick={() => navigate(`/update/${emp.empId}`)}>Update</button>
                <button className="btn btn-danger btn-sm"  onClick={() => deleteEmployee(emp.empId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default List;

