import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

  async create(createDoctorDto: CreateDoctorDto) {
    const existingDoctor = await this.prisma.doctor.findUnique({
      where: { dni: createDoctorDto.dni },
    });

    if (existingDoctor) {
      throw new ConflictException('El DNI ya está registrado');
    }

    return this.prisma.doctor.create({
      data: createDoctorDto,
    });
  }

  async findOne(id: string) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
    });

    if (!doctor) {
      throw new NotFoundException('Doctor no encontrado');
    }

    return doctor;
  }

  async findAll() {
    return this.prisma.doctor.findMany({
      where: { active: true },
    });
  }

  async findBySpecialty(specialty: string) {
    return this.prisma.doctor.findMany({
      where: {
        specialty,
        active: true,
      },
    });
  }

  async update(id: string, updateDoctorDto: UpdateDoctorDto) {
    const doctor = await this.findOne(id);

    return this.prisma.doctor.update({
      where: { id },
      data: updateDoctorDto,
    });
  }

  async deactivate(id: string) {
    const doctor = await this.findOne(id);

    return this.prisma.doctor.update({
      where: { id },
      data: { active: false },
    });
  }
}
