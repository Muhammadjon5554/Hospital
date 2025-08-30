import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Hospital } from '../../hospital/entities/hospital.entity';
import { Patient } from '../../patients/entities/patient.entity';

@Entity({ name: 'rooms' })
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  room_number: string;

  @ManyToOne(() => Hospital, hospital => hospital.rooms, { onDelete: 'CASCADE' })
  hospital: Hospital;

  @OneToMany(() => Patient, patient => patient.room)
  patients: Patient[];
}
