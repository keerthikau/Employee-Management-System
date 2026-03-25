import axios from "axios";
import { useEffect,useState } from "react";
import { useParams,useNavigate} from "react-router-dom";
function Get(){
    const { empId } = useParams();   // URL la irundhu employee id edukkum
  const [employee, setEmployee] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:6575/Emp/api/getId/${empId}`)
      .then(res => setEmployee(res.data))
      .catch(err => console.error(err));
  }, [empId]);

  if (!employee) {
    return <p>Loading employee details...</p>;
  }

  return (
    <div className="container mt-4">
      <h2>Employee Details</h2>
      <table className="table table-bordered table-striped">
        <tbody>
          <tr>
            <th>Employee ID</th>
            <td>{employee.empId}</td>
          </tr>
          <tr>
            <th>Name</th>
            <td>{employee.name}</td>
          </tr>
          <tr>
            <th>Salary</th>
            <td>{employee.salary}</td>
          </tr>
          <tr>
            <th>Gender</th>
            <td>{employee.gender}</td>
          </tr>
          <tr>
            <th>Experience</th>
            <td>{employee.exp}</td>
          </tr>
        </tbody>
      </table>

      <button 
        type="button" 
        className="btn btn-secondary"
        onClick={() => navigate('/')}
      >
        Back
      </button>
    </div>
  );
}
export default Get
