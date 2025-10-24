import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { Room } from '../model/room';
import { environment } from '../../environments/environment.development';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoomService extends GenericService<Room>{

  protected override url: string = `${environment.HOST}/rooms`;

  private roomChange: Subject<Room[]> = new Subject<Room[]>();
  private messageChange: Subject<string> = new Subject<string>();

  getRoomChange(){
    return this.roomChange.asObservable();
  }

  setRoomChange(data: Room[]){
    this.roomChange.next(data);
  }

  getMessageChange(){
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string){
    this.messageChange.next(data);
  }

  findByAvailable(){
      return this.http.get<Room[]>(`${this.url}/available`);
  }
}
