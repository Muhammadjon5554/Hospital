import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Hospital } from "./entities/hospital.entity";
import { CreateHospitalDto, UpdateHospitalDto } from "./dto/create-hospital.dto";

@Injectable()
export class HospitalService {
  constructor(
    @InjectRepository(Hospital)
    private readonly hospitalRepository: Repository<Hospital>,
  ) {}

  create(dto: CreateHospitalDto) {
    const hospital = this.hospitalRepository.create(dto);
    return this.hospitalRepository.save(hospital);
  }

  findAll() {
    return this.hospitalRepository.find({ relations: ['workers', 'rooms'] });
  }

  async findOne(id: number) {
    const hospital = await this.hospitalRepository.findOne({
      where: { id },
      relations: ['workers', 'rooms'],
    });
    if (!hospital) throw new NotFoundException(`Hospital #${id} not found`);
    return hospital;
  }

  async update(id: number, dto: UpdateHospitalDto) {
    await this.hospitalRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.hospitalRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Hospital #${id} not found`);
  }
}

