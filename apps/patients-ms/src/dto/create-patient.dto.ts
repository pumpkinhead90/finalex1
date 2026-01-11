import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  dni: string;

  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  sex: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}
