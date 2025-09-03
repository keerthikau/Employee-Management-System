package com.Employee.Dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.Employee.Repository.EmployeeRepository;
import com.Employee.entity.EmployeeEntity;
import com.globalExceptionHandler.NameNotFoundException;

@Repository
public class EmployeeDao {
@Autowired	
EmployeeRepository er;
public String PostObj(@RequestBody List<EmployeeEntity>e) {
	er.saveAll(e);
	return "Saved Successfully";
}
public List<EmployeeEntity> getObj( ) {
	return er.findAll();
}

public EmployeeEntity getId(Integer t) {
	return er.findById(t).orElse(null);
}
public String updateId(EmployeeEntity m , Integer b) {
    EmployeeEntity x = er.findById(b).get();
    x.setName(m.getName());
    x.setSalary(m.getSalary());
    x.setGender(m.getGender());
    x.setExp(m.getExp());
    er.save(x);
    return "Updated Successfully";
}
public String deleteId(Integer b) {
	er.deleteById(b);
//    EmployeeEntity x = er.findById(b).get();
//    er.delete(x);
    return "Deleted Successfully";
}
public String patchId(EmployeeEntity m, Integer b) {
	EmployeeEntity x = er.findById(b).get();
    x.setName(m.getName());
    //x.setGender(m.getGender());
    er.save(x);
	return "Updated Successfully";
}
public List<EmployeeEntity> getName(String a) throws NameNotFoundException {
	return er.getName(a);
}
public List<EmployeeEntity> getSalary(int a) {
	return er.getSalary(a);
}
}
