import { Customer } from "./customer";
import { Room } from "./room";

export class Reservation {
  id: number;
  customer: Customer;
  room: Room;
  checkInDate: string;
  checkOutDate: string;
}
