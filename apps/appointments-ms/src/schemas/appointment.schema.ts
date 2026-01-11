import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AppointmentDocument = Appointment & Document;

@Schema({ collection: 'appointments' })
export class Appointment {
  @Prop({ required: true })
  patient_id: string;

  @Prop({ required: true })
  doctor_id: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  specialty: string;

  @Prop({ required: true, default: 'agendada', enum: ['agendada', 'cancelada', 'reprogramada'] })
  status: string;
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment);

// Índice único para evitar citas duplicadas
AppointmentSchema.index({ patient_id: 1, doctor_id: 1, date: 1 }, { unique: true });
