import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AdminService } from 'src/app/services/admin.service';

@Component({
  selector: 'app-admindashboard',
  templateUrl: './admindashboard.component.html',
  styleUrls: ['./admindashboard.component.css']
})
export class AdmindashboardComponent implements OnInit {

  name = 'Admin';
  gender = '';
  loggedUser = '';
  currRole = 'admin';

  professors: Observable<any[]> | undefined;
  users: Observable<any[]> | undefined;
  courses: Observable<any[]> | undefined;
  enrollments: Observable<any[]> | undefined;
  enrollmentcount: Observable<any[]> | undefined;
  wishlist: Observable<any[]> | undefined;
  chapters: Observable<any[]> | undefined;

  constructor(
    private _route: Router,
    private _service: AdminService
  ) { }

  ngOnInit(): void {
    this.name = sessionStorage.getItem('name') || 'Admin';
    this.gender = sessionStorage.getItem('gender') || '';
    this.loggedUser = sessionStorage.getItem('loggedUser') || 'Admin';
    this.currRole = sessionStorage.getItem('ROLE') || 'admin';

    this.professors = this._service.getTotalProfessors();
    this.users = this._service.getTotalUsers();
    this.courses = this._service.getTotalCourses();
    this.enrollments = this._service.getTotalEnrollments();
    this.enrollmentcount = this._service.getTotalEnrollmentCount();
    this.wishlist = this._service.getTotalWishlist();
    this.chapters = this._service.getTotalChapters();
  }
}
