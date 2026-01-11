import { Controller, Get, Post, Put, Delete, Body, Param, Query, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(
    @Inject('NATS_CLIENT') private client: ClientProxy,
  ) {}

  @Post()
  async create(@Body() createDoctorDto: CreateDoctorDto) {
    const result = await firstValueFrom(
      this.client.send('doctors.create', createDoctorDto),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.client.send('doctors.findOne', id),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Get()
  async findBySpecialty(@Query('specialty') specialty?: string) {
    if (specialty) {
      const result = await firstValueFrom(
        this.client.send('doctors.findBySpecialty', specialty),
      );
      if (!result.success) {
        throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
      }
      return result.data;
    }
    // Si no hay specialty, retornar todos los doctores activos
    const result = await firstValueFrom(
      this.client.send('doctors.findAll', {}),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateDoctorDto: UpdateDoctorDto) {
    const result = await firstValueFrom(
      this.client.send('doctors.update', { id, data: updateDoctorDto }),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }

  @Delete(':id')
  async deactivate(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.client.send('doctors.deactivate', id),
    );
    if (!result.success) {
      throw new HttpException(result.error, result.statusCode || HttpStatus.INTERNAL_SERVER_ERROR);
    }
    return result.data;
  }
}
