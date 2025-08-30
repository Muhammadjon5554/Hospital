import { IsString, IsInt, IsEmail, IsOptional } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreatePatientDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  phone: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsInt()
  room_id?: number;
}

export class UpdatePatientDto extends PartialType(CreatePatientDto) {}
