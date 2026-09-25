import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Professor } from 'src/app/models/professor';
import { User } from 'src/app/models/user';
import { RegistrationService } from 'src/app/services/registration.service';

type RegistrationTab = 'user' | 'professor';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  activeTab: RegistrationTab = 'user';
  user = new User();
  professor = new Professor();
  msg = '';
  isLoading = false;
  showPassword = false;
  profilePreview: string | null = null;

  constructor(
    private _registrationService: RegistrationService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.user.gender = '';
    this.professor.gender = '';
  }

  setTab(tab: RegistrationTab): void {
    this.activeTab = tab;
    this.msg = '';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onFileSelected(event: any): void {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePreview = e.target.result;
        this.user.profile = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  registerUser(): void {
    this.isLoading = true;
    this.msg = '';
    this._registrationService.registerUserFromRemote(this.user).subscribe(
      data => {
        this.isLoading = false;
        sessionStorage.setItem('username', this.user.username);
        sessionStorage.setItem('gender', this.user.gender);
        this._router.navigate(['/registrationsuccess']);
      },
      error => {
        this.isLoading = false;
        this.msg = error.error?.message || `User with ${this.user.email} already exists or registration failed.`;
      }
    );
  }

  registerProfessor(): void {
    this.isLoading = true;
    this.msg = '';
    this._registrationService.registerProfessorFromRemote(this.professor).subscribe(
      data => {
        this.isLoading = false;
        sessionStorage.setItem('username', this.professor.professorname);
        sessionStorage.setItem('gender', this.professor.gender);
        this._router.navigate(['/registrationsuccess']);
      },
      error => {
        this.isLoading = false;
        this.msg = error.error?.message || `Professor with ${this.professor.email} already exists or registration failed.`;
      }
    );
  }
}