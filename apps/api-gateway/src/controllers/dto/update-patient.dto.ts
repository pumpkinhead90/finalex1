import { IsString, IsEmail, IsOptional, IsBoolean } from 'class-validator';

export class UpdatePatientDto {
  @IsString()
  @IsOptional()
  full_name?: string;

  @IsString()
  @IsOptional()
  sex?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
