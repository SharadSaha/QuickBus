import {
  ArrayNotEmpty,
  IsArray,
  IsOptional,
  IsEmail,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsString,
  Min
} from 'class-validator';

export class CreateBookingDto {
  @IsMongoId()
  busId!: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  seats!: string[];

  @IsObject()
  @IsNotEmpty()
  userInfo!: {
    name: string;
    age: number;
    gender: string;
  };

  @IsNumber()
  @Min(1)
  amount!: number;

  @IsEmail()
  userEmail!: string;

  @IsOptional()
  @IsString()
  couponCode?: string;

  @IsOptional()
  @IsString()
  travelDate?: string;
}
