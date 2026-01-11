import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PatientsClient {
  constructor(
    @Inject('NATS_CLIENT') private client: ClientProxy,
  ) {}

  async findPatientById(id: string) {
    try {
      const result = await firstValueFrom(
        this.client.send('patients.findOne', id),
      );
      return result.success ? result.data : null;
    } catch (error) {
      return null;
    }
  }
}
