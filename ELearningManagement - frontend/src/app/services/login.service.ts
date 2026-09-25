import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

const NAV_URL = environment.apiURL;

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private _http: HttpClient) { }

  public loginUserFromRemote(email: string, password: string) {
    return this._http.post<any>(`${NAV_URL}/loginuser`, { email, password }).pipe(
      map(data => {
        sessionStorage.setItem('loggedUser', email);
        sessionStorage.setItem('ROLE', 'user');
        sessionStorage.setItem('TOKEN', data.token ? `Bearer ${data.token}` : '');
        sessionStorage.setItem('name', data.name || email);
        return data;
      })
    );
  }

  public loginProfessorFromRemote(email: string, password: string) {
    return this._http.post<any>(`${NAV_URL}/loginprofessor`, { email, password }).pipe(
      map(data => {
        sessionStorage.setItem('loggedUser', email);
        sessionStorage.setItem('ROLE', 'professor');
        sessionStorage.setItem('TOKEN', data.token ? `Bearer ${data.token}` : '');
        sessionStorage.setItem('name', data.name || email);
        sessionStorage.setItem('professorStatus', data.status || '');
        return data;
      })
    );
  }

  public loginAdminFromRemote(email: string, password: string) {
    return this._http.post<any>(`${NAV_URL}/adminlogin`, { email, password }).pipe(
      map(data => {
        sessionStorage.setItem('loggedUser', email);
        sessionStorage.setItem('ROLE', 'admin');
        sessionStorage.setItem('TOKEN', data.token ? `Bearer ${data.token}` : '');
        sessionStorage.setItem('name', 'Admin');
        return data;
      })
    );
  }

  isUserLoggedIn(): boolean {
    const user = sessionStorage.getItem('loggedUser');
    return user !== null && user.length > 0;
  }

  isLoggedInAsRole(role: string): boolean {
    const storedRole = sessionStorage.getItem('ROLE');
    return this.isUserLoggedIn() && storedRole?.toLowerCase() === role.toLowerCase();
  }

  isAdminLoggedIn(): boolean {
    return this.isLoggedInAsRole('admin');
  }

  isProfessorLoggedIn(): boolean {
    return this.isLoggedInAsRole('professor');
  }

  isStudentLoggedIn(): boolean {
    return this.isLoggedInAsRole('user');
  }

  getAuthenticatedToken(): string | null {
    return sessionStorage.getItem('TOKEN');
  }

  getAuthenticatedUser(): string | null {
    return sessionStorage.getItem('loggedUser');
  }

  userType(): string | null {
    return sessionStorage.getItem('ROLE');
  }

  logout(): void {
    sessionStorage.clear();
  }
}
