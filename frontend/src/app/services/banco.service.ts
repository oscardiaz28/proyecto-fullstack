import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Banco } from '../interfaces/banco.model';

@Injectable({
  providedIn: 'root'
})
export class BancoService {
  private apiUrl = "http://localhost:3000/api/bancos"

  constructor( private http: HttpClient ) { }

  getAllBancos() : Observable<Banco[]> {
    return this.http.get<Banco[]>(`${this.apiUrl}`)
  }

}
