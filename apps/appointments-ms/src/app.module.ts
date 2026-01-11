import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';
import { Appointment, AppointmentSchema } from './schemas/appointment.schema';
import { PatientsClient } from './clients/patients.client';
import { DoctorsClient } from './clients/doctors.client';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/appointments_db'),
    MongooseModule.forFeature([{ name: Appointment.name, schema: AppointmentSchema }]),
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
  controllers: [AppointmentsController],
  providers: [AppointmentsService, PatientsClient, DoctorsClient],
})
export class AppModule {}
