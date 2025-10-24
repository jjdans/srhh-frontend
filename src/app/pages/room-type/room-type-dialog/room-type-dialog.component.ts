import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RoomTypeService } from '../../../services/room-type.service';
import { RoomType } from '../../../model/room-type';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-room-type-dialog',
  imports: [
    MatDialogModule,
    MatToolbarModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './room-type-dialog.component.html',
  styleUrl: './room-type-dialog.component.css'
})
export class RoomTypeDialogComponent {

  protected form: FormGroup;
  private id: number;
  private isEdit: boolean;

  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<RoomTypeDialogComponent>);
  private roomTypeService = inject(RoomTypeService);

  ngOnInit(): void{
    this.form = new FormGroup({
      id: new FormControl(),
      code: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(5)]),
      name: new FormControl('', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]),
      description: new FormControl('', [Validators.maxLength(150)])
    });

    this.id = this.data;
    this.isEdit = this.data != null;
    this.initForm();
  }

  initForm(): void {
    if(this.isEdit){
      this.roomTypeService.findById(this.id).subscribe(data => {
        this.form.patchValue(data);
      });
    }
  }

  operate(): void {
    if(this.form.invalid){
      return;
    }

    const roomType: RoomType = new RoomType();
    roomType.id = this.form.value['id'];
    roomType.code = this.form.value['code'];
    roomType.name = this.form.value['name'];
    roomType.description = this.form.value['description'];

    if(this.isEdit){
      this.roomTypeService.update(roomType.id, roomType).pipe(
        switchMap(() => this.roomTypeService.findAll()),
        tap(data => this.roomTypeService.setRoomTypeChange(data)),
        tap(() => this.roomTypeService.setMessageChange('Tipo de habitación actualizado correctamente.'))
      ).subscribe();
    }else{
      this.roomTypeService.save(roomType).pipe(
        switchMap(() => this.roomTypeService.findAll()),
        tap(data => this.roomTypeService.setRoomTypeChange(data)),
        tap(() => this.roomTypeService.setMessageChange('Tipo de habitación creado correctamente.'))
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
