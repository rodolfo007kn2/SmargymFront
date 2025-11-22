import { Component } from '@angular/core';
import { ClienteService } from '../../../Services/cliente.service';

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [],
  templateUrl: './cliente.component.html',
  styleUrl: './cliente.component.css'
})
export class ClienteComponent {

  clientes: any[] = [];
  cargando = true;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.clienteService.listarClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.log("Error al cargar clientes:", err);
        this.cargando = false;
      }
    });
  }
}
