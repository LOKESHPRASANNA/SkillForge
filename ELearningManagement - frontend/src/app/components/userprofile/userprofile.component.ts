import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.component.html',
  styleUrls: ['./userprofile.component.css']
})
export class UserprofileComponent implements OnInit {

  user: User = new User();
  isEditing = false;
  isLoading = true;
  isSaving = false;
  msg = '';
  msgType: 'success' | 'error' = 'success';
  loggedUser = '';
  currRole = '';

  confirmPassword = '';
  showPassword = false;

  constructor(
    private _service: UserService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || '';
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this._service.getProfileDetails(this.loggedUser).subscribe(
      (data: User[]) => {
        this.isLoading = false;
        if (data && data.length > 0) {
          this.user = { ...data[0] };
          this.confirmPassword = this.user.password || '';
        }
      },
      () => {
        this.isLoading = false;
        this.showFeedback('Failed to load profile details.', 'error');
      }
    );
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    this.msg = '';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  updateProfile(): void {
    this.isSaving = true;
    this.msg = '';

    this._service.UpdateUserProfile(this.user).subscribe(
      () => {
        this.isSaving = false;
        this.isEditing = false;
        this.showFeedback('Profile updated successfully!', 'success');
      },
      error => {
        this.isSaving = false;
        this.showFeedback(error.error?.message || 'Failed to update profile. Please try again.', 'error');
      }
    );
  }

  private showFeedback(message: string, type: 'success' | 'error'): void {
    this.msg = message;
    this.msgType = type;
    setTimeout(() => {
      this.msg = '';
    }, 4500);
  }
}
