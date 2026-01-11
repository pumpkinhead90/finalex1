import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
import { PatientsClient } from './clients/patients.client';

@Injectable()
export class MedicalRecordsService {
  constructor(
    private prisma: PrismaService,
    private patientsClient: PatientsClient,
  ) {}

  async create(createMedicalRecordDto: CreateMedicalRecordDto) {
    const recordDate = new Date(createMedicalRecordDto.date);

    // Validar que la fecha no sea futura
    if (recordDate > new Date()) {
      throw new BadRequestException('La fecha del historial no puede ser futura');
    }

    // Validar existencia del paciente
    const patient = await this.patientsClient.findPatientById(createMedicalRecordDto.patient_id);
    if (!patient) {
      throw new NotFoundException('Paciente no encontrado');
    }

    return this.prisma.medicalRecord.create({
      data: {
        ...createMedicalRecordDto,
        date: recordDate,
      },
    });
  }

  async findByPatient(patientId: string) {
    return this.prisma.medicalRecord.findMany({
      where: { patient_id: patientId },
      orderBy: { date: 'desc' },
    });
  }
}
