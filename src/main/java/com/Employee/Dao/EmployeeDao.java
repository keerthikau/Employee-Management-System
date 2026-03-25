package com.Employee.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.Employee.Repository.EmployeeRepository;
import com.Employee.entity.EmployeeEntity;


@Repository
public class EmployeeDao {
@Autowired	
EmployeeRepository er;
public String PostObj(List<EmployeeEntity> e) {
	er.saveAll(e);
	return "Saved Successfully";
}

public List<EmployeeEntity> getObj( ) {
	return er.findAll();
}

public EmployeeEntity getId(Integer t) {
	return er.findById(t).orElse(null);
}

public String updateEmployee(Integer id, EmployeeEntity m) {
EmployeeEntity x = er.findById(id).orElse(null);

if (x == null) {
    return "Employee Not Found";
}

x.setName(m.getName());
x.setSalary(m.getSalary());
x.setGender(m.getGender());
x.setExp(m.getExp());

er.save(x);

return "Updated Successfully";
}

public String deleteEmployee(Integer id) {
	if(er.existsById(id)) {
		er.deleteById(id);
	return "Deleted Successfully";
	}
	return "Employee Not Found";
}
}


