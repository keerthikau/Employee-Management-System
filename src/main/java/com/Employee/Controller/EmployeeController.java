package com.Employee.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
import com.globalExceptionHandler.NameNotFoundException;
import com.globalExceptionHandler.SalaryNotFoundException;

@RestController
@RequestMapping(value="/Emp/api")
public class EmployeeController {
	@Autowired
// insert value in Db:
	EmployeeService es;
	@PostMapping(value="/PostValue")
	public String PostObj(@RequestBody List<EmployeeEntity>e) {
		return es.PostObj(e);
	}
	@GetMapping(value="/getvalue")
	public List<EmployeeEntity> getObj( ) {
		return es.getObj();
	}
	//get particular object:
	@GetMapping(value="/getId/{t}")
	public EmployeeEntity getId(@RequestBody List<EmployeeEntity> m,@PathVariable Integer t){
		return es.getId(t);
}
/*	@GetMapping(value="/getName/{r}")
	public EmployeeEntity getName(@RequestBody List<EmployeeEntity> m,@PathVariable Integer r){
		return es.getName(r);
}*/
	@PutMapping(value="/update/{b}")
	public String updateId(@RequestBody EmployeeEntity m,@PathVariable Integer b){
		return es.updateId(m,b);
		
}
	@DeleteMapping(value="/delete/{b}")
	public String deleteId(@PathVariable Integer b){
		return es.deleteId(b);
}
	@PatchMapping(value="/patch/{b}")
	public String patchId(@RequestBody EmployeeEntity m,@PathVariable Integer b){
		return es.patchId(m,b);
}
	
	@GetMapping(value="/getNameException/{a}")
	public List<EmployeeEntity> getName(@PathVariable String a) throws NameNotFoundException {
		return es.getName(a);
	}
	@GetMapping(value="/getSalaryException/{a}")
	public List<EmployeeEntity> getSalary(@PathVariable int a) throws SalaryNotFoundException {
		return es.getSalary(a);
}
}
