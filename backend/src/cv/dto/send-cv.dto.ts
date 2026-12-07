import { Transform } from 'class-transformer';
import {
  IsBooleanString,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SendCvDto {
  @IsEmail() @MaxLength(254) recipientEmail!: string;
  @IsString() @Length(6, 6) verificationCode!: string;
  @IsOptional() @IsString() @MaxLength(80) recipientName?: string;
  @Transform(({ value }) =>
    String(value)
      .replace(/[\r\n]/g, ' ')
      .trim(),
  )
  @IsString()
  @MinLength(3)
  @MaxLength(150)
  subject!: string;
  @IsOptional() @IsString() @MaxLength(1000) message?: string;
  @IsBooleanString() consent!: string;
}
