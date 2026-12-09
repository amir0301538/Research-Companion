import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class ForwardCvDto {
  @IsEmail() @MaxLength(254) recipientEmail!: string;
  @IsString() @MinLength(3) @MaxLength(150) subject!: string;
  @IsString() @MaxLength(1000) message!: string;
}
