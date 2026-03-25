import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
  const [employee, setEmployee] = useState({
    name: "",
    gender:"",
    salary: 0,
    exp:0
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:6575/Emp/api/PostValue`, employee)
      .then(() => {
        alert("Employee Added Successfully!");
        navigate("/"); 
      })
      .catch(err => {
        alert("Error adding employee.");
        console.error(err);
      });
  };

  return (
    <div className="container mt-4">
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label>Gender</label>
          <input
            type="text"
            name="gender"
            value={employee.gender}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        
        <div className="mb-3">
          <label>Salary</label>
          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
        
        <div className="mb-3">
          <label>Experience</label>
          <input
            type="number"
            name="exp"
            value={employee.exp}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>
         <div className="d-flex gap-2 mt-3">
  <button type="submit" className="btn btn-success">Save</button>


<a href="http://localhost:3000/">
  <button type="button" className="btn btn-secondary">Back</button>
</a>


</div>

      </form>
    </div>
  );
}


export default Create;
