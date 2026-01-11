import { Controller, Get, Post, Put, Body, Param, Query, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    @Inject('NATS_CLIENT') private client: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createAppointmentDto: CreateAppointmentDto) {
    const result = await firstValueFrom(
      this.client.send('appointments.create', createAppointmentDto),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get('patient/:patientId')
  async findByPatient(@Param('patientId') patientId: string) {
    const result = await firstValueFrom(
      this.client.send('appointments.findByPatient', patientId),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get('date')
  async findByDate(@Query('date') date: string) {
    const result = await firstValueFrom(
      this.client.send('appointments.findByDate', date),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Put(':id/cancel')
  async cancel(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.client.send('appointments.cancel', id),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Put(':id/reschedule')
  async reschedule(@Param('id') id: string, @Body() updateAppointmentDto: UpdateAppointmentDto) {
    const result = await firstValueFrom(
      this.client.send('appointments.reschedule', { id, data: updateAppointmentDto }),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }
}
