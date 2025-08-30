import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto, UpdateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
  ) {}

  create(dto: CreateAppointmentDto) {
    const appointment = this.appointmentRepository.create({
      ...dto,
      patient: { id: dto.patient_id },
      doctor: { id: dto.doctor_id },
      date: dto.date ? new Date(dto.date) : new Date(), // agar date bo'lmasa hozirgi vaqt
    });
    return this.appointmentRepository.save(appointment);
  }

  findAll() {
    return this.appointmentRepository.find();
  }

  async findOne(id: number) {
    const appointment = await this.appointmentRepository.findOne({ where: { id } });
    if (!appointment) throw new NotFoundException(`Appointment #${id} not found`);
    return appointment;
  }

  async update(id: number, dto: UpdateAppointmentDto) {
    const updateData: any = {
      ...dto,
      patient: dto.patient_id ? { id: dto.patient_id } : undefined,
      doctor: dto.doctor_id ? { id: dto.doctor_id } : undefined,
    };

    if (dto.date) {
      updateData.date = new Date(dto.date);
    }

    await this.appointmentRepository.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.appointmentRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Appointment #${id} not found`);
  }
}

