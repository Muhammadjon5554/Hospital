import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './entities/room.entity';
import { CreateRoomDto, UpdateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
  ) {}

  create(dto: CreateRoomDto) {
    const room = this.roomRepository.create({
      ...dto,
      hospital: dto.hospital_id ? { id: dto.hospital_id } : undefined,
    });
    return this.roomRepository.save(room);
  }

  findAll() {
    return this.roomRepository.find({ relations: ['hospital'] });
  }

  async findOne(id: number) {
    const room = await this.roomRepository.findOne({
      where: { id },
      relations: ['hospital'],
    });
    if (!room) throw new NotFoundException(`Room #${id} not found`);
    return room;
  }

  async update(id: number, dto: UpdateRoomDto) {
    await this.roomRepository.update(id, {
      ...dto,
      hospital: dto.hospital_id ? { id: dto.hospital_id } : undefined,
    });
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.roomRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Room #${id} not found`);
  }
}

