import { IsString, IsEmail, IsOptional, IsBoolean } from 'class-validator';

export class UpdateDoctorDto {
  @IsString()
  @IsOptional()
  full_name?: string;

  @IsString()
  @IsOptional()
  specialty?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
