import { Controller, Get, Post, Body, Param, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';

@Controller('medical-records')
export class MedicalRecordsController {
  constructor(
    @Inject('NATS_CLIENT') private client: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createMedicalRecordDto: CreateMedicalRecordDto) {
    const result = await firstValueFrom(
      this.client.send('medical-records.create', createMedicalRecordDto),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get('patient/:patientId')
  async findByPatient(@Param('patientId') patientId: string) {
    const result = await firstValueFrom(
      this.client.send('medical-records.findByPatient', patientId),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }
}
