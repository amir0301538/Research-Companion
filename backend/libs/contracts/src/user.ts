import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayUnique, IsArray, IsDefined, IsEmail, IsIn, IsOptional, IsString, Length, Matches, MaxLength, ValidateNested } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { RelatedPageQuery } from './phase2';
export const USER_CLIENT='USER_CLIENT';
export const USER_PATTERNS={health:'users.health',register:'users.register',login:'users.login',adminLogin:'users.admin.login',profile:'users.profile',preferences:'users.preferences',preferenceAdd:'users.preference.add',preferenceRemove:'users.preference.remove',forgotPassword:'users.password.forgot',resetPassword:'users.password.reset',sessionCheck:'users.session.check',googleChallenge:'users.google.challenge',googleLogin:'users.google.login'} as const;
export class RegisterDto { @ApiProperty() @IsString() @Length(1,100) name!:string; @ApiProperty() @IsEmail() @MaxLength(254) email!:string; @ApiProperty({minLength:12,maxLength:72}) @IsString() @Length(12,72) @Matches(/\S/) password!:string; }
export class LoginDto { @ApiProperty() @IsEmail() @MaxLength(254) email!:string; @ApiProperty() @IsString() @Length(1,72) password!:string; }
export class ProfileRequest { @IsString() @Matches(/^(?:[a-f0-9-]{36}|(?:scholar|admin):[1-9][0-9]{0,37})$/) id!:string; }

export class GoogleLoginDto {
 @ApiProperty() @IsString() @Length(20,10000) credential!:string;
 @ApiProperty() @IsString() @Matches(/^[a-f0-9]{64}$/) nonce!:string;
}
export class ForgotPasswordDto {
 @ApiProperty() @IsEmail() @MaxLength(254) email!:string;
}
export class ResetPasswordDto extends ForgotPasswordDto {
 @ApiProperty() @IsString() @Matches(/^[a-f0-9]{32}$/) challengeId!:string;
 @ApiProperty() @IsString() @Matches(/^\d{8}$/) code!:string;
 @ApiProperty({minLength:12,maxLength:72}) @IsString() @Length(12,72) @Matches(/\S/) password!:string;
 @ApiProperty({minLength:12,maxLength:72}) @IsString() @Length(12,72) confirmPassword!:string;
}
export class SessionCheckRequest extends ProfileRequest {
 @IsString() @Matches(/^[a-f0-9]{64}$/) credentialVersion!:string;
}
export class PreferenceRequest extends ProfileRequest { @IsString() @Matches(/^(interests|researchers|publications)$/) kind!:string; @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) entityId!:string; }

export const ACCOUNT_PATTERNS = {
 profileUpdate: 'users.profile.update',
 interestsReplace: 'users.interests.replace',
 historyList: 'users.history.list',
 historyRecord: 'users.history.record',
} as const;
const trim = ({value}: {value:unknown}) => typeof value === 'string' ? value.trim() : value;
export class UpdateProfileDto {
 @ApiProperty({ minLength:1, maxLength:100 }) @Transform(trim) @IsString() @Length(1,100) name!:string;
}
export class ReplaceInterestsDto {
 @ApiProperty({ type:[String], maxItems:50 }) @IsArray() @ArrayMaxSize(50) @ArrayUnique()
 @Matches(/^[a-zA-Z0-9_-]{1,80}$/, { each:true }) areaIds!:string[];
}
export class RecordRecommendationDto {
 @ApiProperty({ enum:['researchers','publications','universities'] }) @IsIn(['researchers','publications','universities']) kind!: 'researchers'|'publications'|'universities';
 @ApiProperty() @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) areaId!:string;
 @ApiProperty() @IsString() @Matches(/^[a-zA-Z0-9_-]{1,80}$/) entityId!:string;
}
export class UpdateProfileRequest extends ProfileRequest {
 @IsDefined() @ValidateNested() @Type(() => UpdateProfileDto) payload!: UpdateProfileDto;
}
export class ReplaceInterestsRequest extends ProfileRequest {
 @IsDefined() @ValidateNested() @Type(() => ReplaceInterestsDto) payload!: ReplaceInterestsDto;
}
export class RecommendationHistoryRequest extends ProfileRequest {
 @IsDefined() @ValidateNested() @Type(() => RelatedPageQuery) payload!: RelatedPageQuery;
}
export class RecordRecommendationRequest extends ProfileRequest {
 @IsDefined() @ValidateNested() @Type(() => RecordRecommendationDto) payload!: RecordRecommendationDto;
}
