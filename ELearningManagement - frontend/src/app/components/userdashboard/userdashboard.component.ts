import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminService } from 'src/app/services/admin.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrls: ['./userdashboard.component.css']
})
export class UserdashboardComponent implements OnInit {

  loggedUser = '';
  currRole = '';
  courses: Observable<any[]> | undefined;
  enrollmentcount: Observable<any[]> | undefined;
  wishlist: Observable<any[]> | undefined;
  chapters: Observable<any[]> | undefined;
  myEnrolledCount = 0;
  myWishlistCount = 0;

  constructor(
    private _adminService: AdminService,
    private _userService: UserService
  ) {}

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || 'user';

    this.courses = this._adminService.getTotalCourses();
    this.enrollmentcount = this._adminService.getTotalEnrollmentCount();
    this.wishlist = this._adminService.getTotalWishlist();
    this.chapters = this._adminService.getTotalChapters();

    if (this.loggedUser) {
      this._userService.getEnrollmentByEmail(this.loggedUser, this.currRole).subscribe(
        data => {
          this.myEnrolledCount = data ? data.length : 0;
        },
        () => {}
      );

      this._userService.getWishlistByEmail(this.loggedUser).subscribe(
        data => {
          this.myWishlistCount = data ? data.length : 0;
        },
        () => {}
      );
    }
  }
}
