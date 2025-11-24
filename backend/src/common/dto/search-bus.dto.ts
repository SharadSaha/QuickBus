import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class SearchBusDto {
  @IsString()
  @IsNotEmpty()
  from!: string;

  @IsString()
  @IsNotEmpty()
  to!: string;

  @IsDateString()
  @IsNotEmpty()
  date!: string;
}
