import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Worker } from './entities/worker.entity';
import { CreateWorkerDto, UpdateWorkerDto } from './dto/create-worker.dto';

@Injectable()
export class WorkersService {
  constructor(
    @InjectRepository(Worker)
    private readonly workerRepository: Repository<Worker>,
  ) {}

  async create(dto: CreateWorkerDto): Promise<Worker> {
    const worker = this.workerRepository.create({
      ...dto,
      hospital: { id: dto.hospital_id },
    });
    return await this.workerRepository.save(worker);
  }

  async findAll(): Promise<Worker[]> {
    return await this.workerRepository.find({ relations: ['hospital', 'appointments'] });
  }

  async findOne(id: number): Promise<Worker> {
    const worker = await this.workerRepository.findOne({
      where: { id },
      relations: ['hospital', 'appointments'],
    });
    if (!worker) throw new NotFoundException(`Worker #${id} not found`);
    return worker;
  }

  async update(id: number, dto: UpdateWorkerDto): Promise<Worker> {
    const worker = await this.workerRepository.preload({
      id,
      ...dto,
      hospital: dto.hospital_id ? { id: dto.hospital_id } : undefined,
    });
    if (!worker) throw new NotFoundException(`Worker #${id} not found`);
    return await this.workerRepository.save(worker);
  }

  async remove(id: number): Promise<void> {
    const result = await this.workerRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Worker #${id} not found`);
  }
}


