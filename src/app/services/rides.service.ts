import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Ride } from '../models/ride.model';

const STORAGE_KEY = 'tfm_rides_v1';

@Injectable({
  providedIn: 'root'
})
export class RidesService {

  private ridesSubject = new BehaviorSubject<Ride[]>(this.load());
  rides$ = this.ridesSubject.asObservable();

  private load(): Ride[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private save(rides: Ride[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rides));
    this.ridesSubject.next(rides);
  }

  getAll() {
    return this.ridesSubject.getValue();
  }

  addRide(ride: Ride) {
    const rides = this.getAll();

    if (rides.some(r => r.ownerEmployeeId === ride.ownerEmployeeId)) {
      throw new Error('Employee ID already owns a ride.');
    }

    rides.push(ride);
    this.save(rides);
  }

  bookRide(rideId: string, employeeId: string) {
    const rides = this.getAll();
    const ride = rides.find(r => r.id === rideId);

    if (!ride) throw new Error('Ride not found');

    if (ride.ownerEmployeeId === employeeId)
      throw new Error('Owner cannot book own ride.');

    if (ride.bookings?.includes(employeeId))
      throw new Error('Already booked this ride.');

    if (ride.vacantSeats <= 0)
      throw new Error('No seats available.');

    ride.vacantSeats--;
    ride.bookings = [...(ride.bookings || []), employeeId];

    this.save(rides);
  }
}
