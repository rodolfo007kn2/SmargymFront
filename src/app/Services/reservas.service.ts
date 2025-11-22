import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Reserva } from '../Models/Reserva';

@Injectable({
  providedIn: 'root'
})
export class ReservasService {

 private apiUrl = 'http://localhost:8080/reserva';

  constructor(private http: HttpClient) { }

  // Listar reservas
  listarReservas(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${this.apiUrl}/reservas`);
  }

  // Guardar reserva
  guardarReserva(reserva: Reserva): Observable<any> {
    return this.http.post(`${this.apiUrl}/guardar`, reserva);
  }
}
