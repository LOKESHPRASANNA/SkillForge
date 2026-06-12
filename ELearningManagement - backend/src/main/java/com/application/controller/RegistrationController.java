package com.application.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.application.model.Professor;
import com.application.model.User;
import com.application.services.ProfessorService;
import com.application.services.UserService;

/**
 * Registration Controller
 * Handles user and professor registration requests
 * Author: Lokesh Prasanna M
 */
@RestController
public class RegistrationController {
	
	@Autowired
	private UserService userService;
	
	@Autowired
	private ProfessorService professorService;
	
	@PostMapping({"/userregistration", "/registeruser"})
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<User> userRegistration(@RequestBody User user) throws Exception {
		User userObj = userService.saveUser(user);
		return new ResponseEntity<User>(userObj, HttpStatus.OK);
	}
	
	@PostMapping({"/professorregistration", "/registerprofessor", "/addProfessor"})
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<Professor> professorRegistration(@RequestBody Professor professor) throws Exception {
		professor.setStatus("pending");
		Professor professorObj = professorService.addNewProfessor(professor);
		return new ResponseEntity<Professor>(professorObj, HttpStatus.OK);
	}
	
}
