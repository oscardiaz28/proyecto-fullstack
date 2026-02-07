import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Poliza } from '../interfaces/poliza.model';
import { PolizaDTO } from '../interfaces/update-poliza';
import { PolizaFilters } from '../interfaces/filter.model';

@Injectable({
  providedIn: 'root'
})
export class PolizaService {

  private apiUrl = "http://localhost:3000/api/polizas"

  constructor( private http: HttpClient ) { }

  uploadExcel( file: File ){
    const formData = new FormData()
    formData.append("file", file)
    return this.http.post(`${this.apiUrl}/load`, formData)
  }
  

  getPolizas( params: { page?: number;
    limit?: number;
    bancoId?: number | null;
    monedaId?: number | null;
    fechaInicio?: string | null;
    fechaFin?: string | null } ) : Observable<any> {
    let httpParams = new HttpParams()

    Object.entries(params).forEach( ([key, value]) => {
      if( value !== undefined && value !== null ){
        httpParams = httpParams.set(key, value.toString())
      }
    })

    return this.http.get<any>(`${this.apiUrl}`, { params: httpParams } )
  }

  getPolizaById( id: number ) : Observable<Poliza> {
    return this.http.get<Poliza>(`${this.apiUrl}/${id}`)
  }
  
  deletePoliza(id: number) : Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  updatePoliza(id: number, data: PolizaDTO ){
    return this.http.put(`${this.apiUrl}/${id}`, data)
  }

}
