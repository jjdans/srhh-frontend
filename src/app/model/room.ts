import { RoomType } from "./room-type";

export class Room {
  id: number;
  roomType: RoomType
  number: string;
  price: number;
  available: boolean;
}
