import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  @IsNotEmpty()
  dni: string;

  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  specialty: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}
