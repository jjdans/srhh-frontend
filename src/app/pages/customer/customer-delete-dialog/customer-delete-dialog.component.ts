import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Customer } from '../../../model/customer';
import { CustomerService } from '../../../services/customer.service';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-customer-delete-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './customer-delete-dialog.component.html',
  styleUrl: './customer-delete-dialog.component.css'
})
export class CustomerDeleteDialogComponent {

  protected customer: Customer;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<CustomerDeleteDialogComponent>);
  private customerService = inject(CustomerService);

  ngOnInit(): void {
    this.customer = { ...this.data };
  }

  delete(id: number) {
    this.customerService.delete(id).pipe(
      switchMap(() => this.customerService.findAll()),
      tap(data => this.customerService.setCustomerChange(data)),
      tap(() => this.customerService.setMessageChange('Cliente eliminado.'))
    ).subscribe();

    this.close();
  }

  close(): void {
    this.dialogRef.close();
  }
}
