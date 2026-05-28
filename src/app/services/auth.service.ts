import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { BaseResponse } from '../model/base/base-response.model';
import { environment } from '../../environment/environment';

export interface AuthResponse {
  token: string;
  type: string;
  email: string;
  role: string;
}

export interface AuthUser {
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly BASE = `${environment.baseUrl}/api/v1/auth`;
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly USER_KEY  = 'jwt_user';

  private loggedIn$ = new BehaviorSubject<boolean>(!!this.getToken());
  isLoggedIn$ = this.loggedIn$.asObservable();

  constructor(private http: HttpClient) {}

  register(email: string, password: string): Observable<BaseResponse<AuthResponse>> {
    return this.http.post<BaseResponse<AuthResponse>>(`${this.BASE}/register`, { email, password })
      .pipe(tap(res => this.handleAuthResponse(res)));
  }

  login(email: string, password: string): Observable<BaseResponse<AuthResponse>> {
    return this.http.post<BaseResponse<AuthResponse>>(`${this.BASE}/login`, { email, password })
      .pipe(tap(res => this.handleAuthResponse(res)));
  }

  refresh(): Observable<BaseResponse<AuthResponse>> {
    return this.http.post<BaseResponse<AuthResponse>>(`${this.BASE}/refresh`, {})
      .pipe(tap(res => this.handleAuthResponse(res)));
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.loggedIn$.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUser(): AuthUser | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isAdmin(): boolean {
    return this.getUser()?.role === 'ADMIN';
  }

  private handleAuthResponse(res: BaseResponse<AuthResponse>): void {
    if (res?.data?.token) {
      localStorage.setItem(this.TOKEN_KEY, res.data.token);
      localStorage.setItem(this.USER_KEY, JSON.stringify({ email: res.data.email, role: res.data.role }));
      this.loggedIn$.next(true);
    }
  }
}
