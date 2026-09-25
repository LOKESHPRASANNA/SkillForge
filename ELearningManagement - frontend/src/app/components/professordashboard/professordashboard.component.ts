import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminService } from 'src/app/services/admin.service';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-professordashboard',
  templateUrl: './professordashboard.component.html',
  styleUrls: ['./professordashboard.component.css']
})
export class ProfessordashboardComponent implements OnInit {

  loggedUser = '';
  currRole = '';
  courses: Observable<any[]> | undefined;
  enrollments: Observable<any[]> | undefined;
  enrollmentcount: Observable<any[]> | undefined;
  wishlist: Observable<any[]> | undefined;
  chapters: Observable<any[]> | undefined;
  instructorStatus = '';

  constructor(
    private _adminService: AdminService,
    private _professorService: ProfessorService
  ) {}

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || 'professor';

    this.courses = this._adminService.getTotalCourses();
    this.enrollments = this._adminService.getTotalEnrollments();
    this.enrollmentcount = this._adminService.getTotalEnrollmentCount();
    this.wishlist = this._adminService.getTotalWishlist();
    this.chapters = this._adminService.getTotalChapters();

    if (this.loggedUser) {
      this._professorService.getProfessorListByEmail(this.loggedUser).subscribe(
        res => {
          if (res && res.length > 0) {
            this.instructorStatus = res[0].status || 'pending';
          }
        },
        () => {}
      );
    }
  }
}
