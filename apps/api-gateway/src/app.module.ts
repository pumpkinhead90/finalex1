import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PatientsController } from './controllers/patients.controller';
import { DoctorsController } from './controllers/doctors.controller';
import { AppointmentsController } from './controllers/appointments.controller';
import { MedicalRecordsController } from './controllers/medical-records.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_CLIENT',
        transport: Transport.NATS,
        options: {
          servers: ['nats://localhost:4222'],
        },
      },
    ]),
  ],
  controllers: [
    PatientsController,
    DoctorsController,
    AppointmentsController,
    MedicalRecordsController,
  ],
})
export class AppModule {}
