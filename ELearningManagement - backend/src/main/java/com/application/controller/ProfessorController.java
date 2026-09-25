package com.application.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.application.model.Chapter;
import com.application.model.Course;
import com.application.model.Professor;
import com.application.services.ChapterService;
import com.application.services.CourseService;
import com.application.services.ProfessorService;

/**
 * Professor Controller
 * Handles professor-related requests including course and chapter management.
 * Author: Lokesh Prasanna M
 */
@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class ProfessorController {
	
	@Autowired
	private ProfessorService professorService;
	
	@Autowired
	private CourseService courseService;
	
	@Autowired
	private ChapterService chapterService;
	
	@GetMapping("/professorlist")
	public ResponseEntity<List<Professor>> getProfessors() throws Exception {
		List<Professor> professors = professorService.getAllProfessors();
		return new ResponseEntity<List<Professor>>(professors, HttpStatus.OK);
	}
	
	@PostMapping({"/addnewcourse", "/addCourse"})
	public ResponseEntity<Course> addNewCourse(@RequestBody Course course) throws Exception {
		Course courseObj = courseService.addNewCourse(course);
		return new ResponseEntity<Course>(courseObj, HttpStatus.OK);
	}

	@PutMapping("/updatecourse")
	public ResponseEntity<Course> updateCourse(@RequestBody Course course) throws Exception {
		Course courseObj = courseService.updateCourse(course);
		return new ResponseEntity<Course>(courseObj, HttpStatus.OK);
	}

	@DeleteMapping("/deletecourse/{id}")
	public ResponseEntity<String> deleteCourse(@PathVariable int id) throws Exception {
		courseService.deleteCourse(id);
		return new ResponseEntity<>("Course deleted successfully", HttpStatus.OK);
	}
	
	@PostMapping({"/addchapter", "/addnewchapter"})
	public ResponseEntity<Chapter> addChapter(@RequestBody Chapter chapter) throws Exception {
		Chapter chapterObj = chapterService.addNewChapter(chapter);
		return new ResponseEntity<Chapter>(chapterObj, HttpStatus.OK);
	}
	
	@GetMapping("/getcoursesbyinstructor/{instructorname}")
	public ResponseEntity<List<Course>> getCoursesByInstructor(@PathVariable String instructorname) throws Exception {
		List<Course> courses = courseService.fetchByInstructorname(instructorname);
		return new ResponseEntity<List<Course>>(courses, HttpStatus.OK);
	}
	
	@GetMapping({"/professorprofileDetails/{email}", "/professorlistbyemail/{email}"})
	public ResponseEntity<List<Professor>> getProfileDetails(@PathVariable String email) throws Exception {
		List<Professor> professors = professorService.fetchProfileByEmail(email);
		return new ResponseEntity<List<Professor>>(professors, HttpStatus.OK);
	}
	
	@PutMapping("/updateprofessor")
	public ResponseEntity<Professor> updateProfessorProfile(@RequestBody Professor professor) throws Exception {
		Professor professorObj = professorService.updateProfessorProfile(professor);
		return new ResponseEntity<Professor>(professorObj, HttpStatus.OK);
	}

	@DeleteMapping("/deleteprofessor/{email}")
	public ResponseEntity<String> deleteProfessor(@PathVariable String email) throws Exception {
		professorService.deleteProfessor(email);
		return new ResponseEntity<>("Professor deleted successfully", HttpStatus.OK);
	}
	
	@GetMapping("/gettotalprofessors")
	public ResponseEntity<List<Integer>> getTotalProfessors() throws Exception {
		List<Professor> professors = professorService.getAllProfessors();
		List<Integer> professorsCount = new ArrayList<>();
		professorsCount.add(professors.size());
		return new ResponseEntity<List<Integer>>(professorsCount, HttpStatus.OK);
	}
	
	@GetMapping("/gettotalcourses")
	public ResponseEntity<List<Integer>> getTotalCourses() throws Exception {
		List<Course> courses = courseService.getAllCourses();
		List<Integer> coursesCount = new ArrayList<>();
		coursesCount.add(courses.size());
		return new ResponseEntity<List<Integer>>(coursesCount, HttpStatus.OK);
	}
	
	@GetMapping("/getpendingprofessors")
	public ResponseEntity<List<Professor>> getPendingProfessors() throws Exception {
		List<Professor> allProfessors = professorService.getAllProfessors();
		List<Professor> pendingProfessors = new ArrayList<>();
		for(Professor professor : allProfessors) {
			if(professor.getStatus() != null && professor.getStatus().equalsIgnoreCase("pending")) {
				pendingProfessors.add(professor);
			}
		}
		return new ResponseEntity<List<Professor>>(pendingProfessors, HttpStatus.OK);
	}
	
	@PutMapping("/acceptprofessor/{email}")
	public ResponseEntity<String> acceptProfessor(@PathVariable String email) throws Exception {
		professorService.updateStatus(email);
		return new ResponseEntity<>("Professor approved successfully", HttpStatus.OK);
	}

	@GetMapping("/acceptstatus/{email}")
	public ResponseEntity<String> acceptProfessorStatus(@PathVariable String email) throws Exception {
		professorService.updateStatus(email);
		return new ResponseEntity<>("Professor approved successfully", HttpStatus.OK);
	}
	
	@PutMapping("/rejectprofessor/{email}")
	public ResponseEntity<String> rejectProfessor(@PathVariable String email) throws Exception {
		professorService.rejectStatus(email);
		return new ResponseEntity<>("Professor rejected successfully", HttpStatus.OK);
	}

	@GetMapping("/rejectstatus/{email}")
	public ResponseEntity<String> rejectProfessorStatus(@PathVariable String email) throws Exception {
		professorService.rejectStatus(email);
		return new ResponseEntity<>("Professor rejected successfully", HttpStatus.OK);
	}

	@GetMapping({"/getcoursenames", "/getcoursenames/"})
	public ResponseEntity<List<String>> getCourseNames() throws Exception {
		List<Course> courses = courseService.getAllCourses();
		List<String> courseNames = new ArrayList<>();
		for (Course course : courses) {
			courseNames.add(course.getCoursename());
		}
		return new ResponseEntity<List<String>>(courseNames, HttpStatus.OK);
	}
}
