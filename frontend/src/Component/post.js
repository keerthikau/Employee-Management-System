import axios from "axios";
import { useState } from "react";
function Post(){
    const[employee,setemployee] = useState({
        name:'',salary:0,gender:'',exp:0
    });
function PostEmployee(){
    axios.post("http://localhost:6575/Emp/api/PostValue",employee)
    .then((res)=>console.log(res))
    .catch((err)=>console.error(err))
}
    return (
    <div>
        <label>Enter Your Name :
            <input type = 'text' value={employee.name}
              onChange={(e)=>setemployee(
                {...employee,name:e.target.value}
              )}/>
        </label>
        <label>salary:
           <input type = 'number' value={employee.salary}
              onChange={(e)=>setemployee(
                {...employee,salary:e.target.value}
              )}/> 
        </label>
        <label>Gender :
            <input type = 'text' value={employee.gender}
              onChange={(e)=>setemployee(
                {...employee,gender:e.target.value}
              )}/>
        </label>
        <label>Exp:
           <input type = 'number' value={employee.exp}
              onChange={(e)=>setemployee(
                {...employee,exp:e.target.value}
              )}/> 
        </label>
        <button onClick={PostEmployee}>save</button>
    </div>
);
}
export default Post