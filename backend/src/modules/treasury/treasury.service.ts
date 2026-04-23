import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassTreasury, TreasuryPayment, TransactionStatus, PaymentStatus } from './entities/treasury.entity';
import { CreateTransactionDto, UpdateTransactionDto, ApproveTransactionDto, CreatePaymentDto, VerifyPaymentDto } from './dto/treasury.dto';

@Injectable()
export class TreasuryService {
  constructor(
    @InjectRepository(ClassTreasury)
    private readonly treasuryRepository: Repository<ClassTreasury>,
    @InjectRepository(TreasuryPayment)
    private readonly paymentRepository: Repository<TreasuryPayment>,
  ) {}

  // Transactions
  async findAllTransactions(classId?: string, type?: string, status?: string) {
    const query = this.treasuryRepository
      .createQueryBuilder('treasury')
      .leftJoinAndSelect('treasury.creator', 'creator')
      .leftJoinAndSelect('treasury.approver', 'approver')
      .select([
        'treasury',
        'creator.id',
        'creator.fullName',
        'approver.id',
        'approver.fullName',
      ]);

    if (classId) {
      query.where('treasury.classId = :classId', { classId });
    }

    if (type) {
      query.andWhere('treasury.type = :type', { type });
    }

    if (status) {
      query.andWhere('treasury.status = :status', { status });
    }

    query.orderBy('treasury.date', 'DESC');

    return query.getMany();
  }

  async findOneTransaction(id: string) {
    const transaction = await this.treasuryRepository.findOne({
      where: { id },
      relations: ['creator', 'approver'],
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async createTransaction(createDto: CreateTransactionDto, userId: string) {
    const transaction = this.treasuryRepository.create({
      ...createDto,
      createdBy: userId,
    });

    return this.treasuryRepository.save(transaction);
  }

  async updateTransaction(id: string, updateDto: UpdateTransactionDto) {
    await this.treasuryRepository.update(id, updateDto);
    return this.findOneTransaction(id);
  }

  async approveTransaction(id: string, approveDto: ApproveTransactionDto, userId: string) {
    const transaction = await this.findOneTransaction(id);

    if (transaction.status !== TransactionStatus.PENDING) {
      throw new ForbiddenException('Transaction already processed');
    }

    await this.treasuryRepository.update(id, {
      status: approveDto.status,
      approvedBy: userId,
    });

    return this.findOneTransaction(id);
  }

  async deleteTransaction(id: string) {
    const result = await this.treasuryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Transaction not found');
    }
  }

  async getSummary(classId: string) {
    const transactions = await this.treasuryRepository.find({
      where: { classId, status: TransactionStatus.APPROVED },
    });

    const pemasukan = transactions
      .filter((t) => t.type === 'pemasukan')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const pengeluaran = transactions
      .filter((t) => t.type === 'pengeluaran')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      total_pemasukan: pemasukan,
      total_pengeluaran: pengeluaran,
      saldo: pemasukan - pengeluaran,
    };
  }

  // Payments
  async findAllPayments(treasuryId?: string, userId?: string, status?: string) {
    const query = this.paymentRepository
      .createQueryBuilder('payment')
      .leftJoinAndSelect('payment.user', 'user')
      .leftJoinAndSelect('payment.verifier', 'verifier')
      .select([
        'payment',
        'user.id',
        'user.fullName',
        'user.nim',
        'verifier.id',
        'verifier.fullName',
      ]);

    if (treasuryId) {
      query.where('payment.treasuryId = :treasuryId', { treasuryId });
    }

    if (userId) {
      query.andWhere('payment.userId = :userId', { userId });
    }

    if (status) {
      query.andWhere('payment.status = :status', { status });
    }

    query.orderBy('payment.paymentDate', 'DESC');

    return query.getMany();
  }

  async findOnePayment(id: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: ['user', 'verifier', 'treasury'],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }

  async createPayment(createDto: CreatePaymentDto, userId: string) {
    const payment = this.paymentRepository.create({
      ...createDto,
      userId,
    });

    return this.paymentRepository.save(payment);
  }

  async verifyPayment(id: string, verifyDto: VerifyPaymentDto, userId: string) {
    const payment = await this.findOnePayment(id);

    if (payment.status !== PaymentStatus.PENDING) {
      throw new ForbiddenException('Payment already processed');
    }

    await this.paymentRepository.update(id, {
      status: verifyDto.status,
      verifiedBy: userId,
      verifiedAt: new Date(),
      notes: verifyDto.notes,
    });

    return this.findOnePayment(id);
  }

  async deletePayment(id: string) {
    const result = await this.paymentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Payment not found');
    }
  }
}
