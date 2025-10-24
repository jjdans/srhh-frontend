import { Component, inject, ViewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RoomType } from '../../model/room-type';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { RoomTypeService } from '../../services/room-type.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RoomTypeDialogComponent } from './room-type-dialog/room-type-dialog.component';
import { RoomTypeDeleteDialogComponent } from './room-type-delete-dialog/room-type-delete-dialog.component';

@Component({
  selector: 'app-room-type',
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
  templateUrl: './room-type.component.html',
  styleUrl: './room-type.component.css'
})
export class RoomTypeComponent {

  protected dataSource: MatTableDataSource<RoomType>;
  protected displayedColumns: string[] = ['code', 'name', 'description', 'actions'];

  private roomTypeService = inject(RoomTypeService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  applyFilter(e: any) {
    this.dataSource.filter = e.target.value.trim();
  }

  ngOnInit(): void {
    this.roomTypeService.findAll().subscribe((data) => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });

    this.roomTypeService.getRoomTypeChange().subscribe((data) => this.dataSource.data = data);
    this.roomTypeService.getMessageChange()
      .subscribe((data) => this.snackBar.open(data, 'INFO', {duration: 2500, verticalPosition: 'top', horizontalPosition: 'center'}));
  }

  openDialog(id?: number) {
    this.dialog.open(RoomTypeDialogComponent, {
      width: '520px',
      disableClose: true,
      data: id
    });
  }

  openDeleteDialog(roomType: RoomType){
    this.dialog.open(RoomTypeDeleteDialogComponent, {
      width: '250px',
      disableClose: true,
      data: roomType
    });
  }
}
