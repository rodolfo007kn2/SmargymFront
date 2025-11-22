import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Entrenador } from '../Models/Entrenador'; // Asegúrate que esta ruta sea correcta

@Injectable({
  providedIn: 'root'
})
export class EntrenadorService {

  // URL base de tu controlador de Spring Boot
  private apiUrl = "http://localhost:8080/entrenador";

  constructor(private http: HttpClient) {}

  listarEntrenadores(): Observable<Entrenador[]> {
    // CORREGIDO: Uso correcto de la URL para GET
    return this.http.get<Entrenador[]>(`${this.apiUrl}/listar`);
  }

  guardarEntrenador(entrenador: Entrenador): Observable<any> {
    // CORREGIDO: Uso correcto de la URL para POST
    return this.http.post(`${this.apiUrl}/guardar`, entrenador);
  }
}
