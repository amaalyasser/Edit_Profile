import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private apiUrl = 'https://full.faedg.com/public/api/countries'; 

  constructor(private http: HttpClient) { }

  getCountries(): Observable<{ data: any[] }> {
  return this.http.get<{ data: any[] }>(this.apiUrl);
}
}
