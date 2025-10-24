import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RoomService } from '../../../services/room.service';
import { Observable, switchMap, tap } from 'rxjs';
import { RoomTypeService } from '../../../services/room-type.service';
import { RoomType } from '../../../model/room-type';
import { AsyncPipe } from '@angular/common';
import { Room } from '../../../model/room';

@Component({
  selector: 'app-room-dialog',
  imports: [
    MatDialogModule,
    MatToolbarModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    AsyncPipe,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './room-dialog.component.html',
  styleUrl: './room-dialog.component.css'
})
export class RoomDialogComponent {

  protected form: FormGroup;
  protected roomTypes$: Observable<RoomType[]>;
  private id: number;
  private isEdit: boolean;

  compareType = (roomType1: RoomType, roomType2: RoomType) => roomType1 && roomType2 ? roomType1.id === roomType2.id : roomType1 === roomType2;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<RoomDialogComponent>);
  private roomTypeService = inject(RoomTypeService);
  private roomService = inject(RoomService);

  ngOnInit(): void{
    this.form = new FormGroup({
      id: new FormControl(),
      roomType: new FormControl<RoomType | null>(null, [Validators.required]),
      number: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required, Validators.min(1)]),
      available: new FormControl('true', [Validators.required])
    });

    this.id = this.data;
    this.isEdit = this.data != null;
    this.initForm();
  }

  initForm(): void {
    this.roomTypes$ = this.roomTypeService.findAll();

    if(this.isEdit){
      this.roomService.findById(this.id).subscribe(data => {
        this.form.patchValue(data);
      });
    }
  }

  operate(){
    if(this.form.invalid){
      return;
    }

    const room: Room = new Room();
    room.id = this.form.value['id'];
    room.roomType = this.form.value['roomType'];
    room.number = this.form.value['number'];
    room.price = this.form.value['price'];
    room.available = this.form.value['available'];

    if(this.isEdit){
      this.roomService.update(room.id, room).pipe(
        switchMap(() => this.roomService.findAll()),
        tap(data => this.roomService.setRoomChange(data)),
        tap(() => this.roomService.setMessageChange('Habitación actualizada correctamente.'))
      ).subscribe();
    }else{
      this.roomService.save(room).pipe(
        switchMap(() => this.roomService.findAll()),
        tap(data => this.roomService.setRoomChange(data)),
        tap(() => this.roomService.setMessageChange('Habitación creada correctamente.'))
      ).subscribe();
    }
    this.close();
  }

  close(): void {
    this.dialogRef.close();
  }

  get f(){
    return this.form.controls;
  }
}
