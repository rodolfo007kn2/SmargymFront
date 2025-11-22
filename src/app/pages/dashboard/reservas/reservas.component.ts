import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Reserva } from '../../../Models/Reserva';
import { ReservaService } from '../../../Services/reserva.service';

// 💡 Nuevas importaciones de servicios
import { ClienteService } from '../../../Services/cliente.service';
import { EntrenadorService } from '../../../Services/entrenador.service';


@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservas.component.html',
  styleUrl: './reservas.component.css'
})
export class ReservasComponent implements OnInit {
  reservas: Reserva[] = [];
  cargando = true;
  error = '';

  reserva: Reserva = {
    codreserva: null,
    cliente: '',
    codcliente: 0,
    codentrenador: 0,
    entrenador: '',
    horayfecha: '',
    especialidad: ''
  };

  mensaje: string = '';
  errorGuardado: boolean = false;

  // ❗ ACTALIZACIÓN 1: Arrays para almacenar los datos de la DB
  clientes: any[] = [];
  entrenadores: any[] = [];

  // ❗ ACTALIZACIÓN 2: Inyectar los nuevos servicios
  constructor(
    private reservaService: ReservaService,
    private clienteService: ClienteService, // Inyectado
    private entrenadorService: EntrenadorService // Inyectado
  ) { }

  ngOnInit(): void {
    this.obtenerReservas();
    this.cargarClientes();   // 💡 Llamada para cargar clientes
    this.cargarEntrenadores(); // 💡 Llamada para cargar entrenadores
  }

  // --- MÉTODOS DE CARGA DE DATOS ---

  cargarClientes() {
    this.clienteService.listarClientes().subscribe({
      next: (data) => {
        this.clientes = data;
      },
      error: (err) => {
        console.error('Error al cargar clientes:', err);
        // Puedes añadir un mensaje de error visible al usuario si lo necesitas
      }
    });
  }

  cargarEntrenadores() {
    this.entrenadorService.listarEntrenadores().subscribe({
      next: (data) => {
        this.entrenadores = data;
      },
      error: (err) => {
        console.error('Error al cargar entrenadores:', err);
      }
    });
  }

  // --- MÉTODOS DE RESERVA ---

  obtenerReservas() { /* ... (código que ya funciona) ... */
    this.reservaService.listarReservas().subscribe({
      next: (data) => {
        this.reservas = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar reservas';
        this.cargando = false;
        console.error('Error al listar:', err);
      }
    });
  }

  guardarReserva(): void { /* ... (código que ya funciona) ... */
    this.mensaje = '';
    this.errorGuardado = false;

    const reservaDto = {
        codcliente: this.reserva.codcliente,
        codentrenador: this.reserva.codentrenador,
        horayfecha: this.reserva.horayfecha,
    };

    this.reservaService.guardarReserva(reservaDto).subscribe({
      next: (res) => {
        this.mensaje = '✅ ¡Reserva registrada con éxito!';
        this.obtenerReservas();
        this.resetForm();
      },
      error: (err) => {
        this.errorGuardado = true;
        this.mensaje = err.error || '❌ Error desconocido al guardar la reserva.';
        console.error('Error del Backend:', err);
      }
    });
  }

  resetForm(): void { /* ... (código que ya funciona) ... */
    this.reserva = {
      codreserva: null,
      cliente: '',
      codcliente: 0,
      codentrenador: 0,
      entrenador: '',
      horayfecha: '',
      especialidad: ''
    };
  }
}
