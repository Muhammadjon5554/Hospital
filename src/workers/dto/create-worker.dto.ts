import { IsString, IsEnum, IsInt, IsEmail, IsOptional } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { WorkerRole } from '../entities/worker.entity';

export class CreateWorkerDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsString()
  phone: string;

  @IsEnum(WorkerRole)
  role: WorkerRole;

  @IsInt()
  hospital_id: number;
}

export class UpdateWorkerDto extends PartialType(CreateWorkerDto) {}
