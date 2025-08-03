import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sinistre } from '../models/sinistre.model';

@Injectable({
  providedIn: 'root'
})
export class SinistreService {
  private apiUrl = 'http://localhost:8080/api/sinistres'; // URL to web API

  constructor(private http: HttpClient) { }

  getSinistres(): Observable<Sinistre[]> {
    return this.http.get<Sinistre[]>(this.apiUrl);
  }

  getSinistre(id: number): Observable<Sinistre> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Sinistre>(url);
  }

  addSinistre(sinistre: Sinistre): Observable<Sinistre> {
    return this.http.post<Sinistre>(this.apiUrl, sinistre);
  }

  updateSinistre(sinistre: Sinistre): Observable<Sinistre> {
    const url = `${this.apiUrl}/${sinistre.id}`;
    return this.http.put<Sinistre>(url, sinistre);
  }

  deleteSinistre(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
}