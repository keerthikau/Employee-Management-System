package com.Employee.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.Employee.entity.EmployeeEntity;

public interface EmployeeRepository extends JpaRepository<EmployeeEntity, Integer>{
	
    @Query(value="Select e from EmployeeEntity e Where name=?1")
	List<EmployeeEntity> getName(String a);
    
    @Query(value="select e from EmployeeEntity e where salary=?1")
	List<EmployeeEntity> getSalary(int a);

}
