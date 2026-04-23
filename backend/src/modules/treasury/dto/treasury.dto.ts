import { IsString, IsEnum, IsNumber, IsDateString, IsOptional, IsUUID, Min } from 'class-validator';
import { TransactionType, TransactionStatus, PaymentStatus } from '../entities/treasury.entity';

export class CreateTransactionDto {
  @IsUUID()
  classId: string;

  @IsEnum(TransactionType)
  type: TransactionType;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsString()
  description: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsDateString()
  date: string;

  @IsString()
  @IsOptional()
  receiptUrl?: string;
}

export class UpdateTransactionDto {
  @IsEnum(TransactionType)
  @IsOptional()
  type?: TransactionType;

  @IsNumber()
  @Min(0)
  @IsOptional()
  amount?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsDateString()
  @IsOptional()
  date?: string;

  @IsString()
  @IsOptional()
  receiptUrl?: string;
}

export class ApproveTransactionDto {
  @IsEnum(TransactionStatus)
  status: TransactionStatus;
}

export class CreatePaymentDto {
  @IsUUID()
  treasuryId: string;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsDateString()
  paymentDate: string;

  @IsString()
  @IsOptional()
  paymentProofUrl?: string;

  @IsString()
  @IsOptional()
  notes?: string;
}

export class VerifyPaymentDto {
  @IsEnum(PaymentStatus)
  status: PaymentStatus;

  @IsString()
  @IsOptional()
  notes?: string;
}
