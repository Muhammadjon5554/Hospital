import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Worker } from "src/workers/entities/worker.entity";
import { Room } from "src/rooms/entities/room.entity";

@Entity({ name: 'hospitals' })
export class Hospital {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  location: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @OneToMany(() => Worker, worker => worker.hospital)
  workers: Worker[];

  @OneToMany(() => Room, room => room.hospital)
  rooms: Room[];
}

