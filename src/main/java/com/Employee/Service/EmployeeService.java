package com.Employee.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import com.globalExceptionHandler.NameNotFoundException;
import com.globalExceptionHandler.SalaryNotFoundException;
import com.Employee.Dao.EmployeeDao;
import com.Employee.entity.EmployeeEntity;


@Service
public class EmployeeService {
	@Autowired
	EmployeeDao ed;
	public String PostObj(@RequestBody List<EmployeeEntity> e) {
		return ed.PostObj(e);
	}
	public List<EmployeeEntity> getObj() {
		return ed.getObj();
	}
	public EmployeeEntity getId(Integer t) {
		return ed.getId(t);
	}
	public String updateId(EmployeeEntity m, Integer b) {
		return ed.updateId(m, b);
	}
	public String deleteId(Integer b) {
		return ed.deleteId( b);
	}
	public String patchId(EmployeeEntity m, Integer b) {
		return ed.patchId(m,b);
	}
	public List<EmployeeEntity> getName(String a) throws NameNotFoundException {
		if(ed.getName(a).isEmpty()) {
		 throw new NameNotFoundException("Name Not Found");
		}
		else {
		     return ed.getName(a);
	}	
}
	public List<EmployeeEntity> getSalary(int a) throws SalaryNotFoundException {
		if(ed.getSalary(a).isEmpty()) {
			throw new SalaryNotFoundException("Salary Not Found");
		}
		
		else {
		return ed.getSalary(a);
	}
}
}

