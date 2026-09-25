import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { LoginService } from '../services/login.service';

@Injectable({
  providedIn: 'root'
})
export class ProfessorGuard implements CanActivate 
{
  constructor(private router: Router, private _service: LoginService) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean 
  {
    if (this._service.isProfessorLoggedIn()) 
    {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
