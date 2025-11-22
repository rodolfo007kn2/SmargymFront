import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core'; // Añadido OnInit
import { FormsModule } from '@angular/forms';
import { Entrenador } from '../../../Models/Entrenador';
import { EntrenadorService } from '../../../Services/entrenador.service';

@Component({
  selector: 'app-entrenador',
  standalone: true,
  // Asegúrate que FormsModule esté aquí para que [(ngModel)] funcione
  imports: [CommonModule, FormsModule],
  templateUrl: './entrenador.component.html',
  styleUrl: './entrenador.component.css'
})
export class EntrenadorComponent implements OnInit { // Implementa OnInit
  // ... (tus propiedades)
  entrenadores: Entrenador[] = [];
  cargando = true;
  error = '';

  entrenador: Entrenador = {
   codentrenador: null as any,
    nombre: '',
    apepat: '',
    apemat: '',
    edad: 0,
    correo: '',
    nrodocumento: '',
    especialidad: ''
  };

  mensaje: string = '';

  constructor(private entrenadorService: EntrenadorService) {}

  ngOnInit(): void {
    this.obtenerEntrenadores();
  }

  obtenerEntrenadores() {
    this.entrenadorService.listarEntrenadores().subscribe({
      next: (data) => {
        this.entrenadores = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar entrenadores: ' + (err.message || 'Desconocido');
        this.cargando = false;
        console.error(err);
      }
    });
  }

  guardar(): void {
    // 💡 Paso de Debugging: Ver lo que se va a enviar
    console.log('Enviando datos:', this.entrenador);

    this.entrenadorService.guardarEntrenador(this.entrenador).subscribe({
      next: (res) => {
        this.mensaje = res.mensaje || 'Registrado con éxito';
        this.obtenerEntrenadores(); // Refresca lista
        this.resetForm();
      },
      error: (err) => {
        // Aseguramos que el mensaje del backend (si existe) se muestre
        this.mensaje = err.error?.mensaje || 'Error al registrar. Revisa la consola y Network (código ' + err.status + ')';
        console.error('Error al guardar:', err);
      }
    });
  }

  resetForm(): void {
    this.entrenador = {
      codentrenador: 0,
      nombre: '',
      apepat: '',
      apemat: '',
      edad: 0,
      correo: '',
      nrodocumento: '',
      especialidad: ''
    };
  }
}
