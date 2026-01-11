import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Appointment, AppointmentDocument } from './schemas/appointment.schema';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { PatientsClient } from './clients/patients.client';
import { DoctorsClient } from './clients/doctors.client';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectModel(Appointment.name) private appointmentModel: Model<AppointmentDocument>,
    private patientsClient: PatientsClient,
    private doctorsClient: DoctorsClient,
  ) {}

  async create(createAppointmentDto: CreateAppointmentDto) {
    const appointmentDate = new Date(createAppointmentDto.date);

    // Validar que la fecha no sea pasada
    if (appointmentDate < new Date()) {
      throw new BadRequestException('No se puede crear una cita con una fecha pasada');
    }

    // Validar existencia del paciente
    const patient = await this.patientsClient.findPatientById(createAppointmentDto.patient_id);
    if (!patient) {
      throw new NotFoundException('Paciente no encontrado');
    }

    // Validar existencia y estado activo del doctor
    const doctor = await this.doctorsClient.findDoctorById(createAppointmentDto.doctor_id);
    if (!doctor) {
      throw new NotFoundException('Doctor no encontrado');
    }
    if (!doctor.active) {
      throw new BadRequestException('No se puede crear una cita con un doctor inactivo');
    }

    // Validar que no exista una cita duplicada
    const existingAppointment = await this.appointmentModel.findOne({
      patient_id: createAppointmentDto.patient_id,
      doctor_id: createAppointmentDto.doctor_id,
      date: appointmentDate,
    });

    if (existingAppointment) {
      throw new ConflictException('Ya existe una cita con estos datos');
    }

    const appointment = new this.appointmentModel({
      ...createAppointmentDto,
      date: appointmentDate,
      status: 'agendada',
    });

    return appointment.save();
  }

  async findByPatient(patientId: string) {
    return this.appointmentModel.find({ patient_id: patientId }).exec();
  }

  async findByDate(date: string) {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    return this.appointmentModel.find({
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    }).exec();
  }

  async cancel(id: string) {
    const appointment = await this.appointmentModel.findById(id);
    if (!appointment) {
      throw new NotFoundException('Cita no encontrada');
    }

    appointment.status = 'cancelada';
    return appointment.save();
  }

  async reschedule(id: string, updateAppointmentDto: UpdateAppointmentDto) {
    const appointment = await this.appointmentModel.findById(id);
    if (!appointment) {
      throw new NotFoundException('Cita no encontrada');
    }

    if (updateAppointmentDto.date) {
      const newDate = new Date(updateAppointmentDto.date);
      if (newDate < new Date()) {
        throw new BadRequestException('No se puede reprogramar una cita con una fecha pasada');
      }
      appointment.date = newDate;
    }

    appointment.status = 'reprogramada';
    return appointment.save();
  }
}
