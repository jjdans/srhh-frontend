import { Component, inject, ViewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Room } from '../../model/room';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { RoomService } from '../../services/room.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomDialogComponent } from './room-dialog/room-dialog.component';
import { RoomDeleteDialogComponent } from './room-delete-dialog/room-delete-dialog.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-room',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatSlideToggleModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatDialogModule,
    MatPaginatorModule
  ],
  templateUrl: './room.component.html',
  styleUrl: './room.component.css'
})
export class RoomComponent {

  protected dataSource: MatTableDataSource<Room>;
  protected displayedColumns: string[] = ['roomType', 'number', 'price', 'available', 'actions'];

  private roomService = inject(RoomService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  applyFilter(e: any) {
    this.dataSource.filter = e.target.value.trim();
  }

  changeAvaliable(e: any, room: Room) {
    room.available = e.checked;
    this.roomService.update(room.id, room).pipe(
      switchMap(() => this.roomService.findAll()),
      tap(data => this.roomService.setRoomChange(data)),
      tap(() => this.roomService.setMessageChange(`La habitación # ${room.number} ${room.available ? 'está disponible' : 'no está disponibe'}.`))
    ).subscribe();
  }

  ngOnInit(): void {
    this.roomService.findAll().subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.roomService.getRoomChange().subscribe((data) => this.dataSource.data = data);
    this.roomService.getMessageChange()
      .subscribe((data) => this.snackBar.open(data, 'INFO', {duration: 2500, verticalPosition: 'top', horizontalPosition: 'center'}));
  }

  openDialog(id?: number) {
      this.dialog.open(RoomDialogComponent, {
        width: '520px',
        disableClose: true,
        data: id
      });
    }

    openDeleteDialog(roomType: Room){
      this.dialog.open(RoomDeleteDialogComponent, {
        width: '250px',
        disableClose: true,
        data: roomType
      });
    }
}
