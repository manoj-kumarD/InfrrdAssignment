import { Routes } from '@angular/router';
import { AddRide } from './components/add-ride/add-ride.component';
import { AvailableRides } from './components/available-rides/available-rides.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'add-ride',
    pathMatch: 'full'
  },
  {
    path: 'add-ride',
    component: AddRide
  },
  {
    path: 'available-rides',
    component: AvailableRides
  }
];
