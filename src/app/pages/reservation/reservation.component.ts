import { Component, inject, signal, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Reservation } from '../../model/reservation';
import { ReservationService } from '../../services/reservation.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DatePipe, NgClass } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-reservation',
  imports: [
    MatFormFieldModule,
    MatTableModule,
    MatSortModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatDialogModule,
    MatPaginatorModule,
    DatePipe,
    RouterLink,
    RouterOutlet,
    NgClass
],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css'
})
export class ReservationComponent {

  protected dataSource: MatTableDataSource<Reservation>;
  protected displayedColumns: string[] = ['customer', 'room', 'checkInDate', 'checkOutDate', 'actions'];
  protected isShowForm = false;

  private reservationService = inject(ReservationService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  applyFilter(e: any) {
    this.dataSource.filter = e.target.value.trim();
  }

  ngOnInit(): void {
    this.reservationService.findAll().subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.reservationService.getReservationChange().subscribe((data) => this.dataSource.data = data);
    this.reservationService.getMessageChange()
      .subscribe((data) => this.snackBar.open(data, 'INFO', {duration: 2500, verticalPosition: 'top', horizontalPosition: 'center'}));
    this.reservationService.getShowFormChange().subscribe((data) => this.isShowForm = data);
  }

  openDialog(id?: number) {}

  openDeleteDialog(reservation: Reservation) {}
}
