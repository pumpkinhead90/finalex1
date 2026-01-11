import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Controller()
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @MessagePattern('doctors.create')
  async create(@Payload() createDoctorDto: CreateDoctorDto) {
    try {
      return {
        success: true,
        data: await this.doctorsService.create(createDoctorDto),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('doctors.findOne')
  async findOne(@Payload() id: string) {
    try {
      return {
        success: true,
        data: await this.doctorsService.findOne(id),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('doctors.findAll')
  async findAll() {
    try {
      return {
        success: true,
        data: await this.doctorsService.findAll(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('doctors.findBySpecialty')
  async findBySpecialty(@Payload() specialty: string) {
    try {
      return {
        success: true,
        data: await this.doctorsService.findBySpecialty(specialty),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('doctors.update')
  async update(@Payload() payload: { id: string; data: UpdateDoctorDto }) {
    try {
      return {
        success: true,
        data: await this.doctorsService.update(payload.id, payload.data),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('doctors.deactivate')
  async deactivate(@Payload() id: string) {
    try {
      return {
        success: true,
        data: await this.doctorsService.deactivate(id),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }
}
