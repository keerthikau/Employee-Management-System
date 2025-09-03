package com.globalExceptionHandler;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalException {
	@ExceptionHandler(NameNotFoundException.class)
	public ResponseEntity<Object> rest(NameNotFoundException e){
		return new ResponseEntity<Object>(e.getMessage(),HttpStatus.ALREADY_REPORTED);
	}
   @ExceptionHandler(SalaryNotFoundException.class)
   public ResponseEntity<Object> re(SalaryNotFoundException e){
	   return new ResponseEntity<Object>(e.getMessage(),HttpStatus.ALREADY_REPORTED);
   }
}
