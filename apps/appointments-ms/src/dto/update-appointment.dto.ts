import { IsString, IsDateString, IsOptional } from 'class-validator';

export class UpdateAppointmentDto {
  @IsDateString()
  @IsOptional()
  date?: string;

  @IsString()
  @IsOptional()
  status?: string;
}
