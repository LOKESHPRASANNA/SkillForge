package com.application.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.application.model.Course;
import com.application.model.User;
import com.application.services.CourseService;
import com.application.services.UserService;

/**
 * Admin Controller
 * Handles admin-related requests for dashboard and management
 * Author: Lokesh Prasanna M
 */
@RestController
public class AdminController {
	
	@Autowired
	private UserService userService;
	
	@Autowired
	private CourseService courseService;
	
	@GetMapping("/allusers")
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<List<User>> getAllUsers() throws Exception {
		List<User> users = userService.getAllUsers();
		return new ResponseEntity<List<User>>(users, HttpStatus.OK);
	}
	
	@GetMapping("/allcourses")
	@CrossOrigin(origins = "http://localhost:4200")
	public ResponseEntity<List<Course>> getAllCourses() throws Exception {
		List<Course> courses = courseService.getAllCourses();
		return new ResponseEntity<List<Course>>(courses, HttpStatus.OK);
	}
	
}
