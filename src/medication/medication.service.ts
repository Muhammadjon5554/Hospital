import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medication } from './entities/medication.entity';
import { CreateMedicationDto, UpdateMedicationDto } from './dto/create-medication.dto';

@Injectable()
export class MedicationService {
  constructor(
    @InjectRepository(Medication)
    private readonly medicationRepository: Repository<Medication>,
  ) {}

  create(dto: CreateMedicationDto) {
    const med = this.medicationRepository.create(dto);
    return this.medicationRepository.save(med);
  }

  findAll() {
    return this.medicationRepository.find();
  }

  async findOne(id: number) {
    const med = await this.medicationRepository.findOne({ where: { id } });
    if (!med) throw new NotFoundException(`Medication #${id} not found`);
    return med;
  }

  async update(id: number, dto: UpdateMedicationDto) {
    await this.medicationRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.medicationRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Medication #${id} not found`);
  }
}
