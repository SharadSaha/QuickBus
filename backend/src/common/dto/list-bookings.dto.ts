import { IsEmail, IsOptional } from 'class-validator';

export class ListBookingsDto {
  @IsEmail()
  @IsOptional()
  userEmail?: string;
}
