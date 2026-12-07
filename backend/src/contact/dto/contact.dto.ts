import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ContactDto {
  @IsString() @MinLength(2) @MaxLength(80) name!: string;
  @IsEmail() @MaxLength(254) email!: string;
  @IsString() @MinLength(3) @MaxLength(150) subject!: string;
  @IsString() @MinLength(10) @MaxLength(2000) message!: string;
  @IsOptional() @IsString() @MaxLength(0) website?: string;
}
