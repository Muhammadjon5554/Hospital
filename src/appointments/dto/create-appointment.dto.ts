import { IsInt, IsString, IsDateString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateAppointmentDto {
  @IsInt()
  patient_id: number;

  @IsInt()
  doctor_id: number;

  @IsDateString()
  date: Date;

  @IsString()
  reason: string;
}

export class UpdateAppointmentDto extends PartialType(CreateAppointmentDto) {}
