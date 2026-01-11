import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MedicalRecordsService } from './medical-records.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';

@Controller()
export class MedicalRecordsController {
  constructor(private readonly medicalRecordsService: MedicalRecordsService) {}

  @MessagePattern('medical-records.create')
  async create(@Payload() createMedicalRecordDto: CreateMedicalRecordDto) {
    try {
      return {
        success: true,
        data: await this.medicalRecordsService.create(createMedicalRecordDto),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('medical-records.findByPatient')
  async findByPatient(@Payload() patientId: string) {
    try {
      return {
        success: true,
        data: await this.medicalRecordsService.findByPatient(patientId),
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
