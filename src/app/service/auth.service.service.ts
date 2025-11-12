import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  private baseUrl = 'http://localhost:3000/auth';
  private base = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  onLogin(obj: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, obj);
  } 

  signUp(obj: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, obj);
  }

  allUsers(obj?: any): Observable<any> {
    return this.http.get(`${this.base}/profile`, obj);
  }

  logOut(obj: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, obj);
  }

  refreshToken(obj?: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/token`, obj);
  }
  
}
