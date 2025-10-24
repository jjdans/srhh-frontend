import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { RoomType } from '../model/room-type';
import { environment } from '../../environments/environment.development';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoomTypeService extends GenericService<RoomType>{

  protected override url: string = `${environment.HOST}/roomtypes`;

  private roomTypeChange: Subject<RoomType[]> = new Subject<RoomType[]>();
  private messageChange: Subject<string> = new Subject<string>();

  getRoomTypeChange(){
    return this.roomTypeChange.asObservable();
  }

  setRoomTypeChange(data: RoomType[]){
    this.roomTypeChange.next(data);
  }

  getMessageChange(){
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string){
    this.messageChange.next(data);
  }
}
