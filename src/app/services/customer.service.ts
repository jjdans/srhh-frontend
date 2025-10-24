import { Injectable } from '@angular/core';
import { GenericService } from './generic.service';
import { Customer } from '../model/customer';
import { environment } from '../../environments/environment.development';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService extends GenericService<Customer>{

  protected override url: string = `${environment.HOST}/customers`;

  private customerChange: Subject<Customer[]> = new Subject<Customer[]>();
  private messageChange: Subject<string> = new Subject<string>();

  getCustomerChange(){
    return this.customerChange.asObservable();
  }

  setCustomerChange(data: Customer[]){
    this.customerChange.next(data);
  }

  getMessageChange(){
    return this.messageChange.asObservable();
  }

  setMessageChange(data: string){
    this.messageChange.next(data);
  }
}
