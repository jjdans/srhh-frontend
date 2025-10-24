import { Component, inject, ViewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Customer } from '../../model/customer';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CustomerService } from '../../services/customer.service';
import { CustomerDialogComponent } from './customer-dialog/customer-dialog.component';
import { CustomerDeleteDialogComponent } from './customer-delete-dialog/customer-delete-dialog.component';

@Component({
  selector: 'app-customer',
  imports: [
    MatFormFieldModule,
    MatTableModule,
    MatSortModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatDialogModule,
    MatPaginatorModule
  ],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent {

  protected dataSource: MatTableDataSource<Customer>;
  protected displayedColumns: string[] = ['fistName', 'lastName', 'dni', 'phone', 'email', 'actions'];

  private customerService = inject(CustomerService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  applyFilter(e: any) {
    this.dataSource.filter = e.target.value.trim();
  }

  ngOnInit(): void {
    this.customerService.findAll().subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.customerService.getCustomerChange().subscribe((data) => this.dataSource.data = data);
    this.customerService.getMessageChange()
      .subscribe((data) => this.snackBar.open(data, 'INFO', {duration: 2500, verticalPosition: 'top', horizontalPosition: 'center'}));
  }

  openDialog(id?: number) {
    this.dialog.open(CustomerDialogComponent, {
      width: '520px',
      disableClose: true,
      data: id
    });
  }

  openDeleteDialog(customer: Customer) {
    this.dialog.open(CustomerDeleteDialogComponent, {
      width: '250px',
      disableClose: true,
      data: customer
    });
  }
}
