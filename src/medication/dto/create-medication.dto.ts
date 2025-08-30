import { IsString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateMedicationDto {
  @IsString()
  name: string;

  @IsString()
  dosage: string;

  @IsString()
  instructions: string;
}

export class UpdateMedicationDto extends PartialType(CreateMedicationDto) {}
