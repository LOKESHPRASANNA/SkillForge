import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Professor } from 'src/app/models/professor';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-professorprofile',
  templateUrl: './professorprofile.component.html',
  styleUrls: ['./professorprofile.component.css']
})
export class ProfessorprofileComponent implements OnInit {

  professor: Professor = new Professor();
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
    private _service: ProfessorService,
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
      (data: Professor[]) => {
        this.isLoading = false;
        if (data && data.length > 0) {
          this.professor = { ...data[0] };
          this.confirmPassword = this.professor.password || '';
        }
      },
      () => {
        this.isLoading = false;
        this.showFeedback('Failed to load instructor profile.', 'error');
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

    this._service.UpdateUserProfile(this.professor).subscribe(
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
