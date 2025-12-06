import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RidesService } from '../../services/rides.service';

@Component({
  selector: 'app-add-ride',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './add-ride.component.html',
  styleUrls: ['./add-ride.component.css'],
})
export class AddRide {

  form: any;
  error = '';

  constructor(private fb: FormBuilder, private rides: RidesService) {
    this.form = this.fb.group({
      ownerEmployeeId: ['', Validators.required],
      vehicleType: ['Car', Validators.required],
      vehicleNo: ['', Validators.required],
      vacantSeats: [1, [Validators.required, Validators.min(1)]],
      time: ['', Validators.required],
      pickupPoint: ['', Validators.required],
      destination: ['', Validators.required]
    });

    this.form.valueChanges.subscribe(() => {
    this.error = '';
  });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.value;
    const now = new Date();
    const [h, m] = (v.time as string).split(':').map(Number);
    const rideDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);

    const ride = {
      id: 'ride-' + Math.random().toString(36).substring(2),
      ownerEmployeeId: v.ownerEmployeeId!,
      vehicleType: v.vehicleType! as any,
      vehicleNo: v.vehicleNo!,
      vacantSeats: v.vacantSeats!,
      timeISO: rideDate.toISOString(),
      pickupPoint: v.pickupPoint!,
      destination: v.destination!,
      bookings: []
    };

    try {
      this.rides.addRide(ride);
      alert('Ride added!');
      this.form.reset({ vehicleType: 'Car', vacantSeats: 1 });
    } catch (e: any) {
      this.error = e.message;
    }
  }
}
