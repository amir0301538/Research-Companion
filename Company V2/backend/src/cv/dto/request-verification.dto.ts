import { IsEmail, MaxLength } from 'class-validator';

export class RequestVerificationDto {
  @IsEmail() @MaxLength(254) recipientEmail!: string;
}
