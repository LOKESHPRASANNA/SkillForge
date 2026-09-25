import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { LoginService } from '../services/login.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate 
{
  constructor(private _router: Router, private _service: LoginService) {}
  
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean 
  {
    if (this._service.isAdminLoggedIn()) 
    {
      return true;
    }
    this._router.navigate(['/login']);
    return false;
  }
}
