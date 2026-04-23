import { IsString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { DayOfWeek } from '../entities/schedule.entity';

export class CreateScheduleDto {
  @IsUUID()
  classId: string;

  @IsString()
  subjectName: string;

  @IsString()
  @IsOptional()
  lecturerName?: string;

  @IsEnum(DayOfWeek)
  dayOfWeek: DayOfWeek;

  @IsString()
  startTime: string;

  @IsString()
  endTime: string;

  @IsString()
  @IsOptional()
  roomLocation?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}

export class UpdateScheduleDto {
  @IsString()
  @IsOptional()
  subjectName?: string;

  @IsString()
  @IsOptional()
  lecturerName?: string;

  @IsEnum(DayOfWeek)
  @IsOptional()
  dayOfWeek?: DayOfWeek;

  @IsString()
  @IsOptional()
  startTime?: string;

  @IsString()
  @IsOptional()
  endTime?: string;

  @IsString()
  @IsOptional()
  roomLocation?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}
