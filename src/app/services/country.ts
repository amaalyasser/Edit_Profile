import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private apiUrl = 'https://full.faedg.com/public/api/countries'; 

  constructor(private http: HttpClient) { }

  getCountries(): Observable<any[]> {
    debugger;
    return this.http.get<any[]>(this.apiUrl);
  }
}
