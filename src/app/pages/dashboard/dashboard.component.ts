import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

 constructor(private router:Router,
    private activatedRoute:ActivatedRoute
  ){}

  ngOnInit(): void {
    this.goToHome()
  }

   goToHome() {
    this.router.navigate(['home'], { relativeTo: this.activatedRoute });
  }

  goToCliente() {
    this.router.navigate(['clientes'], { relativeTo: this.activatedRoute });
  }

  goToReserva() {
    this.router.navigate(['reservas'], { relativeTo: this.activatedRoute });
  }

  goToEntrenador() {
    this.router.navigate(['entrenador'], { relativeTo: this.activatedRoute });
  }

}
