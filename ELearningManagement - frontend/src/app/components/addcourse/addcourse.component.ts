import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from 'src/app/models/course';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-addcourse',
  templateUrl: './addcourse.component.html',
  styleUrls: ['./addcourse.component.css']
})
export class AddcourseComponent implements OnInit {

  course = new Course();
  msg = '';
  isLoading = false;

  constructor(
    private _professorService: ProfessorService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.course.coursetype = 'Youtube';
    this.course.skilllevel = 'Basic';
    this.course.language = 'English';
    this.course.enrolleddate = new Date().toISOString().split('T')[0];

    const loggedUser = sessionStorage.getItem('loggedUser');
    const role = sessionStorage.getItem('ROLE');
    if (role === 'professor' && loggedUser) {
      this._professorService.getProfessorListByEmail(loggedUser).subscribe(
        data => {
          if (data && data.length > 0) {
            this.course.instructorname = data[0].professorname || '';
            this.course.instructorinstitution = data[0].institutionname || '';
          }
        },
        () => {}
      );
    }
  }

  addCourse(): void {
    this.isLoading = true;
    this.msg = '';

    this._professorService.addCourse(this.course).subscribe(
      () => {
        this.isLoading = false;
        this._router.navigate(['/addchapter'], { queryParams: { courseName: this.course.coursename } });
      },
      error => {
        this.isLoading = false;
        this.msg = error.error?.message || `A course with name "${this.course.coursename}" already exists!`;
      }
    );
  }
}
