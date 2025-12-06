import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Transport Facility System</h1>

    <nav class="menu">
      <a routerLink="/add-ride" routerLinkActive="active">Add Ride</a>
      <a routerLink="/available-rides" routerLinkActive="active">Available Rides</a>
    </nav>

    <router-outlet></router-outlet>
  `,
  styles: [`
    .menu {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }
    .menu a {
      text-decoration: none;
      font-weight: bold;
      color: #0055aa;
    }
    .active {
      color: #d9534f;
      text-decoration: underline;
    }
  `]
})
export class App {}
