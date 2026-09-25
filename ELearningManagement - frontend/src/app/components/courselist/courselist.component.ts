import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from 'src/app/models/course';
import { Enrollment } from 'src/app/models/enrollment';
import { Wishlist } from 'src/app/models/wishlist';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-courselist',
  templateUrl: './courselist.component.html',
  styleUrls: ['./courselist.component.css']
})
export class CourselistComponent implements OnInit {

  allCourses: Course[] = [];
  filteredCourses: Course[] = [];
  selectedCourse: Course | null = null;
  enrolledCourseNames: Set<string> = new Set();
  wishlistCourseNames: Set<string> = new Set();

  loggedUser = '';
  currRole = '';
  searchTerm = '';
  selectedType = 'ALL';
  selectedLevel = 'ALL';

  isLoading = true;
  toastMessage = '';
  toastType: 'success' | 'warning' | 'error' = 'success';
  showDetailsModal = false;
  showEnrollSuccessModal = false;
  showNotEnrolledAlert = false;
  justEnrolledCourse: Course | null = null;

  constructor(
    private _userService: UserService,
    private _router: Router
  ) {}

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || '';

    this.loadAllCourses();
    this.loadUserEnrollmentsAndWishlist();
  }

  loadAllCourses(): void {
    this.isLoading = true;
    this._userService.getAllCourses().subscribe(
      (courses: Course[]) => {
        this.allCourses = courses || [];
        this.applyFilters();
        this.isLoading = false;
      },
      () => {
        // Fallback to youtube + website combined if getAllCourses fails
        this._userService.getYoutubeCourseList().subscribe(
          yt => {
            this._userService.getWebsiteCourseList().subscribe(
              web => {
                this.allCourses = [...(yt || []), ...(web || [])];
                this.applyFilters();
                this.isLoading = false;
              },
              () => { this.isLoading = false; }
            );
          },
          () => { this.isLoading = false; }
        );
      }
    );
  }

  loadUserEnrollmentsAndWishlist(): void {
    if (!this.loggedUser) return;

    this._userService.getEnrollmentByEmail(this.loggedUser, this.currRole || 'user').subscribe(
      (enrollments: Enrollment[]) => {
        if (enrollments) {
          enrollments.forEach(e => {
            if (e.coursename) this.enrolledCourseNames.add(e.coursename);
          });
        }
      },
      () => {}
    );

    this._userService.getWishlistByEmail(this.loggedUser).subscribe(
      (wishlist: Wishlist[]) => {
        if (wishlist) {
          wishlist.forEach(w => {
            if (w.coursename) this.wishlistCourseNames.add(w.coursename);
          });
        }
      },
      () => {}
    );
  }

  applyFilters(): void {
    this.filteredCourses = this.allCourses.filter(course => {
      const matchesSearch = !this.searchTerm ||
        (course.coursename && course.coursename.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (course.instructorname && course.instructorname.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (course.description && course.description.toLowerCase().includes(this.searchTerm.toLowerCase()));

      const matchesType = this.selectedType === 'ALL' ||
        (course.coursetype && course.coursetype.toLowerCase() === this.selectedType.toLowerCase());

      const matchesLevel = this.selectedLevel === 'ALL' ||
        (course.skilllevel && course.skilllevel.toLowerCase() === this.selectedLevel.toLowerCase());

      return matchesSearch && matchesType && matchesLevel;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  setTypeFilter(type: string): void {
    this.selectedType = type;
    this.applyFilters();
  }

  setLevelFilter(level: string): void {
    this.selectedLevel = level;
    this.applyFilters();
  }

  openDetails(course: Course): void {
    this.selectedCourse = course;
    this.showDetailsModal = true;
  }

  closeDetails(): void {
    this.showDetailsModal = false;
  }

  isEnrolled(coursename: string): boolean {
    return this.enrolledCourseNames.has(coursename);
  }

  isWishlisted(coursename: string): boolean {
    return this.wishlistCourseNames.has(coursename);
  }

  enrollCourse(course: Course): void {
    if (!this.loggedUser) {
      this.showToast('Please log in to enroll in courses.', 'warning');
      this._router.navigate(['/login']);
      return;
    }

    if (this.isEnrolled(course.coursename)) {
      this.showToast('You are already enrolled in this course!', 'warning');
      return;
    }

    const enrollment = new Enrollment();
    enrollment.courseid = course.courseid;
    enrollment.coursename = course.coursename;
    enrollment.enrolledusertype = this.currRole;
    enrollment.instructorname = course.instructorname;
    enrollment.instructorinstitution = course.instructorinstitution;
    enrollment.enrolledcount = course.enrolledcount;
    enrollment.youtubeurl = course.youtubeurl;
    enrollment.websiteurl = course.websiteurl;
    enrollment.coursetype = course.coursetype;
    enrollment.skilllevel = course.skilllevel;
    enrollment.language = course.language;
    enrollment.description = course.description;

    this._userService.enrollNewCourse(enrollment, this.loggedUser, this.currRole).subscribe(
      () => {
        this.enrolledCourseNames.add(course.coursename);
        this.justEnrolledCourse = course;
        this.showEnrollSuccessModal = true;
        this.showToast(`Successfully enrolled in "${course.coursename}"!`, 'success');
      },
      () => {
        this.showToast('Enrollment failed. Please try again.', 'error');
      }
    );
  }

  toggleWishlist(course: Course): void {
    if (!this.loggedUser) {
      this.showToast('Please log in to save to your wishlist.', 'warning');
      return;
    }

    if (this.isWishlisted(course.coursename)) {
      this._userService.removeFromWishlist(course.coursename, this.loggedUser).subscribe(
        () => {
          this.wishlistCourseNames.delete(course.coursename);
          this.showToast(`Removed "${course.coursename}" from wishlist`, 'success');
        },
        () => {
          this.showToast('Failed to update wishlist.', 'error');
        }
      );
    } else {
      const item = new Wishlist();
      item.courseid = course.courseid;
      item.coursename = course.coursename;
      item.likeduser = this.loggedUser;
      item.likedusertype = this.currRole;
      item.instructorname = course.instructorname;
      item.instructorinstitution = course.instructorinstitution;
      item.enrolledcount = course.enrolledcount;
      item.coursetype = course.coursetype;
      item.websiteurl = course.websiteurl;
      item.skilllevel = course.skilllevel;
      item.language = course.language;
      item.description = course.description;

      this._userService.addToWishlist(item).subscribe(
        () => {
          this.wishlistCourseNames.add(course.coursename);
          this.showToast(`Added "${course.coursename}" to wishlist!`, 'success');
        },
        () => {
          this.showToast('Failed to add to wishlist.', 'error');
        }
      );
    }
  }

  visitCourse(course: Course): void {
    if (this.isEnrolled(course.coursename) || this.currRole === 'admin' || this.currRole === 'professor') {
      if (course.coursetype === 'Website' && course.websiteurl) {
        window.open(course.websiteurl, '_blank');
      } else {
        this._router.navigate(['/fullcourse', course.coursename]);
      }
    } else {
      this.selectedCourse = course;
      this.showNotEnrolledAlert = true;
    }
  }

  showToast(message: string, type: 'success' | 'warning' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    setTimeout(() => {
      this.toastMessage = '';
    }, 3500);
  }
}
