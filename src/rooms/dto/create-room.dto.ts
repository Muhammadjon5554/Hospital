import { IsString, IsInt, IsOptional } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateRoomDto {
  @IsString()
  room_number: string;

  @IsOptional()
  @IsInt()
  hospital_id?: number;
}

export class UpdateRoomDto extends PartialType(CreateRoomDto) {}
