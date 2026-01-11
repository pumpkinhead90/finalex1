import { Controller, Get, Post, Put, Delete, Body, Param, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Controller('patients')
export class PatientsController {
  constructor(
    @Inject('NATS_CLIENT') private client: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createPatientDto: CreatePatientDto) {
    const result = await firstValueFrom(
      this.client.send('patients.create', createPatientDto),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.client.send('patients.findOne', id),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get()
  async findAll() {
    const result = await firstValueFrom(
      this.client.send('patients.findAll', {}),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updatePatientDto: UpdatePatientDto) {
    const result = await firstValueFrom(
      this.client.send('patients.update', { id, data: updatePatientDto }),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Delete(':id')
  async deactivate(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.client.send('patients.deactivate', id),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }
}
