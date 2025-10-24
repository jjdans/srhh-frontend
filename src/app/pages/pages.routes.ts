import { CustomerComponent } from "./customer/customer.component";
import { ReservationEditComponent } from "./reservation/reservation-edit/reservation-edit.component";
import { ReservationComponent } from "./reservation/reservation.component";
import { RoomTypeComponent } from "./room-type/room-type.component";
import { RoomComponent } from "./room/room.component";

export const pagesRoutes = [
  { path: 'reservation', component: ReservationComponent,
    children: [{ path: 'new', component: ReservationEditComponent }]
  },
  { path: 'customer', component: CustomerComponent },
  { path: 'room', component: RoomComponent },
  { path: 'room-type', component: RoomTypeComponent }
];
