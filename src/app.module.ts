import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entitylar
import { Appointment } from './appointments/entities/appointment.entity';
import { Patient } from './patients/entities/patient.entity';
import { Worker } from './workers/entities/worker.entity';
import { Room } from './rooms/entities/room.entity';
import { Hospital } from './hospital/entities/hospital.entity';
import { Medication } from './medication/entities/medication.entity';

// Modulelar
import { AppointmentsModule } from './appointments/appointments.module';
import { PatientsModule } from './patients/patients.module';
import { WorkersModule } from './workers/workers.module';
import { RoomsModule } from './rooms/rooms.module';
import { HospitalModule } from './hospital/hospital.module';
import { MedicationModule } from './medication/medication.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1421',
      database: 'n17',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AppointmentsModule,
    PatientsModule,
    WorkersModule,
    RoomsModule,
    HospitalModule,
    MedicationModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
