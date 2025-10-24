import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CustomerService } from '../../../services/customer.service';
import { Customer } from '../../../model/customer';
import { catchError, finalize, switchMap, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-customer-dialog',
  imports: [
    MatDialogModule,
    MatToolbarModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './customer-dialog.component.html',
  styleUrl: './customer-dialog.component.css'
})
export class CustomerDialogComponent {

  protected form: FormGroup;
  protected loading = false;
  private id: number;
  private isEdit: boolean;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<CustomerDialogComponent>);
  private customerService = inject(CustomerService);

  ngOnInit(): void{
    this.form = new FormGroup({
      id: new FormControl(),
      firstName: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(70)]),
      lastName: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(70)]),
      dni: new FormControl('', [Validators.required, Validators.minLength(5)]),
      phone: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(15), Validators.pattern('^[0-9]+$')]),
      email: new FormControl('', [Validators.required, Validators.email])
    });

    this.id = this.data;
    this.isEdit = this.data != null;
    this.initForm();
  }

  initForm(): void {
    if(this.isEdit){
      this.customerService.findById(this.id).subscribe(data => {
        this.form.patchValue(data);
      });
    }
  }

  operate(): void {
    if(this.form.invalid){
      return;
    }

    this.loading = true;
    const customer: Customer = new Customer();
    customer.id = this.form.value['id'];
    customer.firstName = this.form.value['firstName'];
    customer.lastName = this.form.value['lastName'];
    customer.dni = this.form.value['dni'];
    customer.phone = this.form.value['phone'];
    customer.email = this.form.value['email'];

    if(this.isEdit){
      this.customerService.update(customer.id, customer).pipe(
        switchMap(() => this.customerService.findAll()),
        tap(data => this.customerService.setCustomerChange(data)),
        tap(() => this.customerService.setMessageChange('Cliente actualizado correctamente.'))
      ).subscribe();
    }else{
      this.customerService.save(customer).pipe(
        switchMap(() => this.customerService.findAll()),
        tap(data => this.customerService.setCustomerChange(data)),
        tap(() => this.customerService.setMessageChange('Cliente creado correctamente.')),
      ).subscribe();
    }
    this.close();
  }

  private setValidationErrors(errors: Record<string, string[]>): void {
    Object.keys(errors).forEach(field => {
      if (this.form.get(field)) {
        const message = errors[field].join(', ');
        this.form.get(field)?.setErrors({ backend: message });
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  get f(){
    return this.form.controls;
  }
}
