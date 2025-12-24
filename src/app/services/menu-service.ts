import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MenuResponse } from '../models/menuResponse';
import { Page } from '../models/pages';
import { catchError, map, Observable, throwError } from 'rxjs';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private apiUrl = 'http://localhost:8082/api/menus'

  constructor(private http:HttpClient,private authService:AuthService,private router:Router){}

  // menu.service.ts
// menu.service.ts
getAllMenus(page: number = 0, size: number = 10): Observable<Page<MenuResponse>> {
  const params = new HttpParams()
    .set('page', page.toString())
    .set('size', size.toString())
    .set('sort', 'menuId');

  return this.http.get<Page<MenuResponse>>(this.apiUrl, { params });
}

  createMenu(formData: FormData): Observable<MenuResponse> {
    return this.http.post<MenuResponse>(this.apiUrl, formData);
  }


  getAvailableMenus(): Observable<MenuResponse[]> {
    return this.http.get<MenuResponse[]>(`${this.apiUrl}`);
  }

}
