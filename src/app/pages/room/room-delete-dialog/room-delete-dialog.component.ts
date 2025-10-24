import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Room } from '../../../model/room';
import { RoomService } from '../../../services/room.service';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-room-delete-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './room-delete-dialog.component.html',
  styleUrl: './room-delete-dialog.component.css'
})
export class RoomDeleteDialogComponent {

  protected room: Room;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<RoomDeleteDialogComponent>);
  private roomService = inject(RoomService);

  ngOnInit(): void {
    this.room = { ...this.data };
  }

  delete(id: number) {
    this.roomService.delete(id).pipe(
      switchMap(() => this.roomService.findAll()),
      tap(data => this.roomService.setRoomChange(data)),
      tap(() => this.roomService.setMessageChange('Habitación eliminada.'))
    ).subscribe();

    this.close();
  }

  close(): void {
    this.dialogRef.close();
  }
}
