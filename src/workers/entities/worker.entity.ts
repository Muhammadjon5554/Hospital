import { Appointment } from "src/appointments/entities/appointment.entity";
import { Hospital } from "src/hospital/entities/hospital.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

export enum WorkerRole {
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  GUARD = 'GUARD',
}

@Entity({ name: 'workers' })
export class Worker {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column({ type: 'enum', enum: WorkerRole })
  role: WorkerRole;

  @ManyToOne(() => Hospital, hospital => hospital.workers)
  hospital: Hospital;

  @OneToMany(() => Appointment, appointment => appointment.doctor)
  appointments: Appointment[];
}
