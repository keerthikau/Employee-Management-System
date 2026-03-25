package com.Employee.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.Employee.Dao.EmployeeDao;
import com.Employee.entity.EmployeeEntity;


@Service
public class EmployeeService {
	@Autowired
	EmployeeDao ed;
	public String PostObj(List<EmployeeEntity> e) {
		return ed.PostObj(e);
	}
	
	public List<EmployeeEntity> getObj() {
		return ed.getObj();
	}
	
	public EmployeeEntity getId(Integer t) {
		return ed.getId(t);
	}
	
	 public String updateEmployee(Integer id, EmployeeEntity m) {
	        return ed.updateEmployee(id, m);
	    }

	public String deleteEmployee(Integer id) {
		return ed.deleteEmployee(id);
	}
	 
}
	 
	