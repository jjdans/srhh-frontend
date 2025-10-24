import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { RoomType } from '../../../model/room-type';
import { RoomTypeService } from '../../../services/room-type.service';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-room-type-delete-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './room-type-delete-dialog.component.html',
  styleUrl: './room-type-delete-dialog.component.css'
})
export class RoomTypeDeleteDialogComponent {

  protected roomType: RoomType;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<RoomTypeDeleteDialogComponent>);
  private roomTypeService = inject(RoomTypeService);

  ngOnInit(): void {
    this.roomType = { ...this.data };
  }

  delete(id: number) {
    this.roomTypeService.delete(id).pipe(
      switchMap(() => this.roomTypeService.findAll()),
      tap(data => this.roomTypeService.setRoomTypeChange(data)),
      tap(() => this.roomTypeService.setMessageChange('Tipo de habitación eliminada.'))
    ).subscribe();

    this.close();
  }

  close(): void {
    this.dialogRef.close();
  }
}
