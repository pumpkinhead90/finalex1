import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Controller()
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @MessagePattern('patients.create')
  async create(@Payload() createPatientDto: CreatePatientDto) {
    try {
      return {
        success: true,
        data: await this.patientsService.create(createPatientDto),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('patients.findOne')
  async findOne(@Payload() id: string) {
    try {
      return {
        success: true,
        data: await this.patientsService.findOne(id),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('patients.findAll')
  async findAll() {
    try {
      return {
        success: true,
        data: await this.patientsService.findAll(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('patients.update')
  async update(@Payload() payload: { id: string; data: UpdatePatientDto }) {
    try {
      return {
        success: true,
        data: await this.patientsService.update(payload.id, payload.data),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('patients.deactivate')
  async deactivate(@Payload() id: string) {
    try {
      return {
        success: true,
        data: await this.patientsService.deactivate(id),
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
