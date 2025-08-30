import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UpdateMedicationDto } from "../dto/create-medication.dto";

@Entity({ name: 'medications' })
export class Medication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  dosage: string;

  @Column()
  instructions: string;
}
