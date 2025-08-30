import { IsString, IsEmail } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateHospitalDto {
  @IsString()
  name: string;

  @IsString()
  location: string;

  @IsString()
  phone: string;

  @IsEmail()
  email: string;
}

export class UpdateHospitalDto extends PartialType(CreateHospitalDto) {}
