import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { CreatePatientDto, UpdatePatientDto } from './dto/create-patient.dto';

@Injectable()
export class PatientsService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
  ) {}

  create(dto: CreatePatientDto) {
    const patient = this.patientRepository.create({
      ...dto,
      room: dto.room_id ? { id: dto.room_id } : undefined,
    });
    return this.patientRepository.save(patient);
  }

  findAll() {
    return this.patientRepository.find({ relations: ['room'] });
  }

  async findOne(id: number) {
    const patient = await this.patientRepository.findOne({
      where: { id },
      relations: ['room'],
    });
    if (!patient) throw new NotFoundException(`Patient #${id} not found`);
    return patient;
  }

  async update(id: number, dto: UpdatePatientDto) {
    await this.patientRepository.update(id, {
      ...dto,
      room: dto.room_id ? { id: dto.room_id } : undefined,
    });
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.patientRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Patient #${id} not found`);
  }
}

