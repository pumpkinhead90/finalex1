import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async create(createPatientDto: CreatePatientDto) {
    // Validar DNI único
    const existingPatient = await this.prisma.patient.findUnique({
      where: { dni: createPatientDto.dni },
    });

    if (existingPatient) {
      throw new ConflictException('El DNI ya está registrado');
    }

    // Validar formato de DNI (8 dígitos)
    if (!/^\d{8}$/.test(createPatientDto.dni)) {
      throw new BadRequestException('El DNI debe tener 8 dígitos');
    }

    return this.prisma.patient.create({
      data: createPatientDto,
    });
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      throw new NotFoundException('Paciente no encontrado');
    }

    return patient;
  }

  async findAll() {
    return this.prisma.patient.findMany({
      where: { active: true },
    });
  }

  async update(id: string, updatePatientDto: UpdatePatientDto) {
    const patient = await this.findOne(id);

    return this.prisma.patient.update({
      where: { id },
      data: updatePatientDto,
    });
  }

  async deactivate(id: string) {
    const patient = await this.findOne(id);

    return this.prisma.patient.update({
      where: { id },
      data: { active: false },
    });
  }
}
