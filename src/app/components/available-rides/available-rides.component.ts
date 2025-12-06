import { Component } from '@angular/core';
import { NgFor, DatePipe, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RidesService } from '../../services/rides.service';
import { Ride } from '../../models/ride.model';

@Component({
  selector: 'app-available-rides',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe, FormsModule],
  templateUrl: './available-rides.component.html',
  styleUrls: ['./available-rides.component.css'],
})
export class AvailableRides {

  rides: Ride[] = [];
  searchTime: string = '';

  constructor(private rideService: RidesService) {
    this.rides = this.rideService.getAll();
  }

  bookRide(ride: Ride) {
    const empId = prompt('Enter your Employee ID');
    if (!empId) return;

    try {
      this.rideService.bookRide(ride.id, empId);
      alert('Ride booked successfully!');
      this.rides = this.rideService.getAll();
    } catch (e: any) {
      alert(e.message);
    }
  }

  filterByType(type: string) {
    const all = this.rideService.getAll();
    this.rides = type ? all.filter(r => r.vehicleType === type) : all;
  }

  searchByTime() {
    if (!this.searchTime) return;

    const now = new Date();
    const [h, m] = this.searchTime.split(':').map(Number);
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);

    const rides = this.rideService.getAll();
    const buffer = 60 * 60 * 1000;

    this.rides = rides.filter(r => {
      const rideTime = new Date(r.timeISO).getTime();
      return Math.abs(rideTime - target.getTime()) <= buffer;
    });
  }
}
