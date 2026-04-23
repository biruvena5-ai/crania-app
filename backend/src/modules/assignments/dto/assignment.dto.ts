import { IsString, IsUUID, IsOptional, IsDateString } from 'class-validator';

export class CreateAssignmentDto {
  @IsUUID()
  classId: string;

  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  subject: string;

  @IsDateString()
  dueDate: string;

  @IsString()
  @IsOptional()
  attachmentUrl?: string;
}

export class SubmitAssignmentDto {
  @IsString()
  submissionUrl: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
