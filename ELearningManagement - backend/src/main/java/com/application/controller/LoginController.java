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
 * Login Controller
 * Handles user and professor login requests
 * Author: Lokesh Prasanna M
 */
@RestController
public class LoginController {
	
	@Autowired
	private UserService userService;
	
	@Autowired
	private ProfessorService professorService;
	
	@PostMapping({"/userlogin", "/loginuser"})
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<User> userLogin(@RequestBody User user) throws Exception {
		User userObj = userService.fetchUserByEmailAndPassword(user.getEmail(), user.getPassword());
		if (userObj != null) {
			return new ResponseEntity<User>(userObj, HttpStatus.OK);
		} else {
			return new ResponseEntity<User>(userObj, HttpStatus.NOT_FOUND);
		}
	}
	
	@PostMapping({"/professorlogin", "/loginprofessor"})
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<Professor> professorLogin(@RequestBody Professor professor) throws Exception {
		Professor professorObj = professorService.fetchProfessorByEmailAndPassword(professor.getEmail(), professor.getPassword());
		if (professorObj != null) {
			return new ResponseEntity<Professor>(professorObj, HttpStatus.OK);
		} else {
			return new ResponseEntity<Professor>(professorObj, HttpStatus.NOT_FOUND);
		}
	}
	
}
