import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Moneda } from '../interfaces/moneda.model';

@Injectable({
  providedIn: 'root'
})
export class MonedaService {

   private apiUrl = "http://localhost:3000/api/monedas"

  constructor( private http: HttpClient ) { }

  getAllMonedas() : Observable<Moneda[]> {
      return this.http.get<Moneda[]>(`${this.apiUrl}`)
    }
  
}
