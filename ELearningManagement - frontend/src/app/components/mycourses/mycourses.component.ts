import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Enrollment } from 'src/app/models/enrollment';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-mycourses',
  templateUrl: './mycourses.component.html',
  styleUrls: ['./mycourses.component.css']
})
export class MycoursesComponent implements OnInit {

  enrollments: Enrollment[] = [];
  loggedUser = '';
  currRole = '';
  isLoading = true;

  constructor(
    private _service: UserService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || '';

    this.loadEnrollments();
  }

  loadEnrollments(): void {
    this.isLoading = true;
    this._service.getEnrollmentByEmail(this.loggedUser, this.currRole).subscribe(
      data => {
        this.enrollments = data || [];
        this.isLoading = false;
      },
      () => {
        this.isLoading = false;
      }
    );
  }

  visitCourse(course: Enrollment): void {
    if (course.coursetype === 'Website' && course.websiteurl) {
      window.open(course.websiteurl, '_blank');
    } else {
      this._router.navigate(['/fullcourse', course.coursename]);
    }
  }
}
