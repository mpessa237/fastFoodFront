import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UtilisateurRequest } from '../models/utilisateurRequest';
import { catchError, Observable } from 'rxjs';
import { LoginRequest } from '../models/loginRequest';
import { LoginResponse } from '../models/loginResponse';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
    private apiUrl = 'http://localhost:8082/api/auth'; // Remplace par ton URL de backend

  constructor(private http: HttpClient) {}

  // Inscription d'un utilisateur normal
registerUser(userData: UtilisateurRequest): Observable<any> {
  const headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  return this.http.post(
    `${this.apiUrl}/register`,
    userData,
    { headers: headers }
  );
}
  // Inscription d'un admin
  registerAdmin(userData: UtilisateurRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/register`, userData);
  }

  login(loginRequest: LoginRequest): Observable<LoginResponse> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.post<LoginResponse>(
      `${this.apiUrl}/authenticate`,
      loginRequest,
      { headers: headers }
    );
  }

  // Dans auth.service.ts
getUserRole(): string | null {
  const roles = this.getRoles();
  return roles && roles.length > 0 ? roles[0] : null;
}

isAdmin(): boolean {
  const role = this.getUserRole();
  return role === 'ADMIN';
}

isClient(): boolean {
  const role = this.getUserRole();
  return role === 'CLIENT';
}


   // Sauvegarder les tokens dans le localStorage
  saveTokens(loginResponse: LoginResponse): void {
    localStorage.setItem('accessToken', loginResponse.accessToken);
    localStorage.setItem('refreshToken', loginResponse.refreshToken);
    localStorage.setItem('accessTokenExpiration', loginResponse.accessTokenExpiration.toString());
    localStorage.setItem('roles', JSON.stringify(loginResponse.roles));
  }

    isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) return true;
    try {
      const decoded: any = jwt_decode(token);
      return decoded.exp * 1000 < Date.now();
    } catch (e) {
      return true;
    }
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  // Récupérer le token d'accès
 // getAccessToken(): string | null {
  //  return localStorage.getItem('accessToken');
  //}

  // Récupérer les rôles de l'utilisateur
  getRoles(): string[] | null {
    const roles = localStorage.getItem('roles');
    return roles ? JSON.parse(roles) : null;
  }

  // Déconnecter l'utilisateur
  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('accessTokenExpiration');
    localStorage.removeItem('roles');
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
function jwt_decode(token: string): any {
  throw new Error('Function not implemented.');
}

