import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {

  loggedUser = '';
  currRole = '';
  displayName = '';
  private routerSub?: Subscription;

  constructor(private _loginService: LoginService, private _router: Router) {}

  ngOnInit(): void {
    this.loadUserInfo();
    // Re-read session on every navigation (handles login/logout)
    this.routerSub = this._router.events.pipe(
      filter((e: any) => e instanceof NavigationEnd)
    ).subscribe(() => this.loadUserInfo());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private loadUserInfo(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole   = sessionStorage.getItem('ROLE') || '';
    this.displayName = sessionStorage.getItem('name') || this.loggedUser;
  }

  get isAdmin(): boolean     { return this.currRole === 'admin'; }
  get isProfessor(): boolean { return this.currRole === 'professor'; }
  get isUser(): boolean      { return this.currRole === 'user'; }
  get isLoggedIn(): boolean  { return !!this.loggedUser; }

  navigateHome(): void {
    if (this.isAdmin)     this._router.navigate(['/admindashboard']);
    else if (this.isProfessor) this._router.navigate(['/professordashboard']);
    else if (this.isUser) this._router.navigate(['/userdashboard']);
    else                  this._router.navigate(['/']);
  }

  logout(): void {
    this._loginService.logout();
    this._router.navigate(['/login']);
  }
}
