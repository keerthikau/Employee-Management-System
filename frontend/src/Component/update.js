import axios from "axios";
import {useState,useEffect} from "react";
import { useParams,useNavigate} from "react-router-dom";

function Update(){
    const { empId } = useParams();
  const [employee, setEmployee] = useState({
    name: '',
    salary: '',
    gender: '',
    exp: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:6575/Emp/api/getId/${empId}`)
      .then(res => setEmployee(res.data))
      .catch(err => console.error(err));
  }, [empId]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:6575/Emp/api/update/${empId}`, employee)
      .then(() => {
        alert("Employee updated successfully!");
        navigate('/');
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container mt-4">
      <h2>Update Employee</h2>
      <form onSubmit={handleSubmit}>
        <table className="table table-bordered table-striped">
          <tbody>
            <tr>
              <th>Name</th>
              <td>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={employee.name}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <th>Salary</th>
              <td>
                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  value={employee.salary}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <th>Gender</th>
              <td>
                <select
                  name="gender"
                  className="form-control"
                  value={employee.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </td>
            </tr>
            <tr>
              <th>Experience</th>
              <td>
                <input
                  type="number"
                  name="exp"
                  className="form-control"
                  value={employee.exp}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
          </tbody>
        </table>

        <button type="submit" className="btn btn-success me-2">Update</button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
          Back
        </button>
      </form>
    </div>
  );
}

export default Update;
//     const [employee,setEmployee] = useState({
//         name:'',
//         gender:'',
//         salary:0,
//         exp:0
//     });
//     const {empId} = useParams();
//     const navigate = useNavigate();
//     useEffect(()=>{
//         axios.get(`http://localhost:6575/Emp/api/getId/${empId}`)
//         .then((r)=>setEmployee(r.data))
//         .catch((err)=>console.error(err))},[empId]
//     );
//     function updateEmployee(){
//         axios.put(`http://localhost:6575/Emp/api/update/${empId}`,employee)
//         .then(res => {
//         alert("Employee updated successfully!");
//       navigate("/");
//         })
//         .catch(err => {
//         alert("Error updating employee.");
//         console.error(err);
//       });
//   };
// return (
//     <div>
//         <label>Name:  
//             <input type = 'text' value={employee.name}
//             onChange={(e)=>setEmployee({...employee,name:e.target.value})}/>
//         </label>

//         <label>Gender:
//             <input type = 'text' value={employee.gender}
//             onChange={(e)=>setEmployee({...employee,gender:e.target.value})}/>
//         </label>

        
    
//         <label>Salary:
//         <input type = 'number' value={employee.salary}
//             onChange={(e)=>setEmployee({...employee, salary: Number(e.target.value)})}/>
//         </label>
        
//         <label>Experience:
//         <input type = 'number' value={employee.exp}
//             onChange={(e)=>setEmployee({...employee, exp: Number(e.target.value)})}/>
//         </label>
        
//         <button onClick={updateEmployee}>Update</button>
//     </div>
// );
// }
// export default Update