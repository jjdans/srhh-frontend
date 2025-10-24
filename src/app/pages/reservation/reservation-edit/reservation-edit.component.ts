import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { Customer } from '../../../model/customer';
import { catchError, finalize, map, Observable, switchMap, tap, throwError } from 'rxjs';
import { CustomerService } from '../../../services/customer.service';
import { FlexLayoutModule } from 'ngx-flexible-layout';
import { Room } from '../../../model/room';
import { RoomService } from '../../../services/room.service';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ReservationService } from '../../../services/reservation.service';
import { format } from 'date-fns';
import { Reservation } from '../../../model/reservation';

@Component({
  selector: 'app-reservation-edit',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatAutocompleteModule,
    AsyncPipe,
    FlexLayoutModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    RouterLink
  ],
  templateUrl: './reservation-edit.component.html',
  styleUrl: './reservation-edit.component.css'
})
export class ReservationEditComponent {

  protected form: FormGroup;
  protected loading = false;
  protected customers: Customer[];
  protected customerControl: FormControl = new FormControl();
  protected customerFiltered$: Observable<Customer[]>;
  protected customer: Customer = null;
  protected rooms$: Observable<Room[]>;
  currentDate: Date = new Date();

  compareRoom = (room1: Room, room2: Room) => room1 && room2 ? room1.id === room2.id : room1 === room2;

  private router = inject(Router);
  private customerService = inject(CustomerService);
  private roomService = inject(RoomService);
  private reservationService = inject(ReservationService);

  ngOnInit(): void{
    this.form = new FormGroup({
      id: new FormControl(),
      customer: this.customerControl,
      firstName: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(70)]),
      lastName: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(70)]),
      dni: new FormControl('', [Validators.required, Validators.minLength(5)]),
      phone: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern('^[0-9]+$')]),
      email: new FormControl('', [Validators.required, Validators.email]),
      room: new FormControl<Room | null>(null, [Validators.required]),
      checkInDate: new FormControl(null, [Validators.required, this.checkInDateValidator]),
      checkOutDate: new FormControl(null, [Validators.required])
    }, {validators: this.dateRangeValidator});

    this.customerControl.valueChanges.subscribe(value => {
      if(value !== this.customer){
        this.customer = null;
        this.form.get('firstName')?.reset();
        this.form.get('lastName')?.reset();
        this.form.get('dni')?.reset();
        this.form.get('phone')?.reset();
        this.form.get('email')?.reset();
      }
    });

    this.loadInitialData();

    this.customerFiltered$ = this.customerControl.valueChanges.pipe(
      map(value => this.filterCustomers(value))
    );
  }

  // Valida que la fecha de entrada no sea anterior a hoy
  private checkInDateValidator = (control: any) => {
    this.currentDate.setHours(0, 0, 0, 0);
    const value = control.value;
    if (value && value < this.currentDate) {
      return { pastDate: true };
    }
    return null;
  }

  // Valida que la fecha de salida sea mayor o igual a la de entrada
  private dateRangeValidator = (group: FormGroup) => {
    const inDate = group.get('checkInDate')?.value;
    const outDate = group.get('checkOutDate')?.value;
    if (inDate && outDate && outDate < inDate) {
      return { invalidRange: true };
    }
    return null;
  };

  private filterCustomers(val: any) {
    if(val?.id > 0){
      return this.customers.filter(
        (el) =>
          el.dni.toLowerCase().includes(val.dni.toLowerCase()) ||
          el.firstName.toLowerCase().includes(val.firstName.toLowerCase()) ||
          el.lastName.toLowerCase().includes(val.lastName.toLowerCase()) ||
          el.email.toLowerCase().includes(val.email.toLowerCase())
      );
    } else {
      return this.customers.filter(
        (el) =>
          el.dni.toLowerCase().includes(val?.toLowerCase()) ||
          el.firstName.toLowerCase().includes(val?.toLowerCase()) ||
          el.lastName.toLowerCase().includes(val?.toLowerCase()) ||
          el.email.toLowerCase().includes(val?.toLowerCase())
      );
    }
  }

  showCustomer(val: any){
    return val ? val.firstName + ' ' + val.lastName + ' | ' + val.dni: val;
  }

  private loadInitialData() {
    this.rooms$ = this.roomService.findByAvailable();
    this.customerService.findAll().subscribe(data => this.customers = data);
  }

  selectedCustomer(e: any){
    if(e.option != null){
      this.customer = e.option.value;
      this.form.patchValue(e.option.value);
    }
  }

  operate(): void {
    this.loading = true;

    if(this.customer == null){
      this.customer = new Customer();
      this.customer.id = null;
      this.customer.firstName = this.form.value['firstName'];
      this.customer.lastName = this.form.value['lastName'];
      this.customer.dni = this.form.value['dni'];
      this.customer.phone = this.form.value['phone'];
      this.customer.email = this.form.value['email'];
    }

    const reservation: Reservation = new Reservation();
    reservation.id = null;
    reservation.customer = this.customer;
    reservation.room = this.form.value['room'];
    reservation.checkInDate = format(this.form.value['checkInDate'], "yyyy-MM-dd");
    reservation.checkOutDate = format(this.form.value['checkOutDate'], "yyyy-MM-dd");

    this.reservationService.save(reservation).pipe(
        switchMap(() => this.reservationService.findAll()),
        tap(data => this.reservationService.setReservationChange(data)),
        tap(() => this.reservationService.setMessageChange('Reservación creada correctamente.'))
    ).subscribe();
    this.cancel();
    this.router.navigate(['/pages/reservation']);
  }

  cancel(): void {
    this.reservationService.setShowFormChange(false);
  }

  get f(){
    return this.form.controls;
  }
}
