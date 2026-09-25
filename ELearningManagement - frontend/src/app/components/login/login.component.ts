import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

type LoginTab = 'user' | 'professor' | 'admin';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  activeTab: LoginTab = 'user';

  // User login
  userEmail = '';
  userPassword = '';

  // Professor login
  professorEmail = '';
  professorPassword = '';

  // Admin login
  adminEmail = '';
  adminPassword = '';

  // UI State
  msg = '';
  isLoading = false;
  showUserPassword = false;
  showProfPassword = false;
  showAdminPassword = false;

  constructor(private _service: LoginService, private _router: Router) { }

  ngOnInit(): void {
    // If already logged in, redirect
    if (this._service.isUserLoggedIn()) {
      const role = this._service.userType();
      if (role === 'admin') this._router.navigate(['/admindashboard']);
      else if (role === 'professor') this._router.navigate(['/professordashboard']);
      else if (role === 'user') this._router.navigate(['/userdashboard']);
    }
  }

  setTab(tab: LoginTab): void {
    this.activeTab = tab;
    this.msg = '';
  }

  forgotPassword(): void {
    this.msg = 'Please contact support@skillforge.com or your administrator to reset credentials.';
  }

  loginUser(): void {
    if (!this.userEmail || !this.userPassword) {
      this.msg = 'Please enter email and password.';
      return;
    }
    this.isLoading = true;
    this.msg = '';
    this._service.loginUserFromRemote(this.userEmail, this.userPassword).subscribe(
      (data: any) => {
        this.isLoading = false;
        this._router.navigate(['/userdashboard']);
      },
      (error: any) => {
        this.isLoading = false;
        this.msg = error.error?.error || 'Invalid credentials. Please try again.';
      }
    );
  }

  loginProfessor(): void {
    if (!this.professorEmail || !this.professorPassword) {
      this.msg = 'Please enter email and password.';
      return;
    }
    this.isLoading = true;
    this.msg = '';
    this._service.loginProfessorFromRemote(this.professorEmail, this.professorPassword).subscribe(
      (data: any) => {
        this.isLoading = false;
        if (data.status === 'reject') {
          this.msg = 'Your account has been rejected. Please contact the admin.';
          this._service.logout();
          return;
        }
        if (data.status === 'pending') {
          this.msg = 'Your account is pending admin approval. Please check back later.';
          this._service.logout();
          return;
        }
        this._router.navigate(['/professordashboard']);
      },
      (error: any) => {
        this.isLoading = false;
        this.msg = error.error?.error || 'Invalid credentials. Please try again.';
      }
    );
  }

  adminLogin(): void {
    if (!this.adminEmail || !this.adminPassword) {
      this.msg = 'Please enter admin email and password.';
      return;
    }
    this.isLoading = true;
    this.msg = '';
    this._service.loginAdminFromRemote(this.adminEmail, this.adminPassword).subscribe(
      (data: any) => {
        this.isLoading = false;
        this._router.navigate(['/admindashboard']);
      },
      (error: any) => {
        this.isLoading = false;
        this.msg = error.error?.error || 'Invalid admin credentials.';
      }
    );
  }
}
