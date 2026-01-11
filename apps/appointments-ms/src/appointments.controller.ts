import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Controller()
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @MessagePattern('appointments.create')
  async create(@Payload() createAppointmentDto: CreateAppointmentDto) {
    try {
      return {
        success: true,
        data: await this.appointmentsService.create(createAppointmentDto),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('appointments.findByPatient')
  async findByPatient(@Payload() patientId: string) {
    try {
      return {
        success: true,
        data: await this.appointmentsService.findByPatient(patientId),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('appointments.findByDate')
  async findByDate(@Payload() date: string) {
    try {
      return {
        success: true,
        data: await this.appointmentsService.findByDate(date),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('appointments.cancel')
  async cancel(@Payload() id: string) {
    try {
      return {
        success: true,
        data: await this.appointmentsService.cancel(id),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        statusCode: error.status || 500,
      };
    }
  }

  @MessagePattern('appointments.reschedule')
  async reschedule(@Payload() payload: { id: string; data: UpdateAppointmentDto }) {
    try {
      return {
        success: true,
        data: await this.appointmentsService.reschedule(payload.id, payload.data),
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
