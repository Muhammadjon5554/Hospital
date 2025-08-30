import { Patient } from "src/patients/entities/patient.entity";
import { Worker } from "src/workers/entities/worker.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'appointments' })
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Patient, patient => patient.appointments, { nullable: false })
  patient: Patient;
  
  @ManyToOne(() => Worker, worker => worker.appointments, { nullable: false })
  doctor: Worker;

  @Column({ type: 'timestamptz', default: () => 'NOW()' })
  date: Date;

  @Column()
  reason: string;
}


