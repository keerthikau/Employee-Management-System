package com.Employee.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Employee.Service.EmployeeService;
import com.Employee.entity.EmployeeEntity;


@RestController
//@CrossOrigin("http://localhost:3000")
@CrossOrigin("*")
@RequestMapping(value = "/Emp/api")
public class EmployeeController {
	@Autowired
	EmployeeService es;

	@PostMapping(value = "/PostValue")
	public String PostObj(@RequestBody List<EmployeeEntity> e) {
		return es.PostObj(e);
	}

	@GetMapping(value = "/getvalue")
	public List<EmployeeEntity> getObj() {
		return es.getObj();
	}

	 //get particular object:
	
	  @GetMapping(value="/getId/{t}") 
	  public EmployeeEntity getId(@PathVariable Integer t){ 
		  return es.getId(t); 
		  }

	  
	@PutMapping("/update/{id}")
	public String updateEmployee(@PathVariable Integer id, @RequestBody EmployeeEntity m) {
		return es.updateEmployee(id, m);
	}
	
	@DeleteMapping("/delete/{id}")
	public String deleteEmployee(@PathVariable Integer id) {
		return es.deleteEmployee(id);
	}

}
