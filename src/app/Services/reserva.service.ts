import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private apiUrl = 'http://localhost:8080/reserva';  // URL de tu backend

  constructor(private http: HttpClient) { }

  // Listar reservas
  listarReservas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reservas`);
  }

  // Guardar reserva
  guardarReserva(reserva: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/guardar`, reserva);
  }
}
