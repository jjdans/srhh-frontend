import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { Reservation } from '../model/reservation';
import { environment } from '../../environments/environment.development';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservationService extends GenericService<Reservation>{

  protected override url: string = `${environment.HOST}/reservations`;

  private customerChange: Subject<Reservation[]> = new Subject<Reservation[]>();
  private messageChange: Subject<string> = new Subject<string>();
  private showFormChange: Subject<boolean> = new Subject<boolean>();

  getReservationChange(){
    return this.customerChange.asObservable();
  }

  setReservationChange(data: Reservation[]){
    this.customerChange.next(data);
  }

  getMessageChange(){
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string){
    this.messageChange.next(data);
  }

  getShowFormChange(){
    return this.showFormChange.asObservable();
  }

  setShowFormChange(data: boolean){
    this.showFormChange.next(data);
  }
}
