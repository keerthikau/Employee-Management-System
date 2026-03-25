import logo from './logo.svg';
import './App.css';
import {BrowserRouter,Routes,Route,useNavigate} from 'react-router-dom'
import Get from './Component/get';
import Create from './Component/create';
import List from './Component/list';
import Post from './Component/post';
import Update from './Component/update';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


function App() {
  return(<BrowserRouter><Routes>
     <Route path = '/' element={<List/>}/>
     <Route path="/add" element={<Create />} />
     <Route path = '/get/:empId' element={<Get/>}/>
     <Route path = '/update/:empId' element={<Update/>}/>
     

    </Routes>
   </BrowserRouter>
  );
  }

export default App;
  // return(<BrowserRouter><Routes>
  //   <Route path = '' element={<List/>}/>
  //   <Route path = '/get' element={<Get/>}/>
  //   <Route path = '/post' element={<Post/>}/>
  //   <Route path = '/update' element={<Update/>}/>
  // </Routes>
  // </BrowserRouter>
  
  // );

  