import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { TreasuryService } from './treasury.service';
import {
  CreateTransactionDto,
  UpdateTransactionDto,
  ApproveTransactionDto,
  CreatePaymentDto,
  VerifyPaymentDto,
} from './dto/treasury.dto';

@Controller('treasury')
export class TreasuryController {
  constructor(private readonly treasuryService: TreasuryService) {}

  // Transactions
  @Get('transactions')
  findAllTransactions(
    @Query('classId') classId?: string,
    @Query('type') type?: string,
    @Query('status') status?: string,
  ) {
    return this.treasuryService.findAllTransactions(classId, type, status);
  }

  @Get('transactions/:id')
  findOneTransaction(@Param('id') id: string) {
    return this.treasuryService.findOneTransaction(id);
  }

  @Post('transactions')
  createTransaction(@Body() createDto: CreateTransactionDto) {
    const userId = 'temp-user-id'; // TODO: Get from JWT
    return this.treasuryService.createTransaction(createDto, userId);
  }

  @Put('transactions/:id')
  updateTransaction(
    @Param('id') id: string,
    @Body() updateDto: UpdateTransactionDto,
  ) {
    return this.treasuryService.updateTransaction(id, updateDto);
  }

  @Put('transactions/:id/approve')
  approveTransaction(
    @Param('id') id: string,
    @Body() approveDto: ApproveTransactionDto,
  ) {
    const userId = 'temp-user-id'; // TODO: Get from JWT
    return this.treasuryService.approveTransaction(id, approveDto, userId);
  }

  @Delete('transactions/:id')
  deleteTransaction(@Param('id') id: string) {
    return this.treasuryService.deleteTransaction(id);
  }

  @Get('summary')
  getSummary(@Query('classId') classId: string) {
    return this.treasuryService.getSummary(classId);
  }

  // Payments
  @Get('payments')
  findAllPayments(
    @Query('treasuryId') treasuryId?: string,
    @Query('userId') userId?: string,
    @Query('status') status?: string,
  ) {
    return this.treasuryService.findAllPayments(treasuryId, userId, status);
  }

  @Get('payments/:id')
  findOnePayment(@Param('id') id: string) {
    return this.treasuryService.findOnePayment(id);
  }

  @Post('payments')
  createPayment(@Body() createDto: CreatePaymentDto) {
    const userId = 'temp-user-id'; // TODO: Get from JWT
    return this.treasuryService.createPayment(createDto, userId);
  }

  @Put('payments/:id/verify')
  verifyPayment(
    @Param('id') id: string,
    @Body() verifyDto: VerifyPaymentDto,
  ) {
    const userId = 'temp-user-id'; // TODO: Get from JWT
    return this.treasuryService.verifyPayment(id, verifyDto, userId);
  }

  @Delete('payments/:id')
  deletePayment(@Param('id') id: string) {
    return this.treasuryService.deletePayment(id);
  }
}
