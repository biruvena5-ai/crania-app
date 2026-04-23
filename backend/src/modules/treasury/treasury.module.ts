import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TreasuryService } from './treasury.service';
import { TreasuryController } from './treasury.controller';
import { ClassTreasury, TreasuryPayment } from './entities/treasury.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClassTreasury, TreasuryPayment])],
  controllers: [TreasuryController],
  providers: [TreasuryService],
  exports: [TreasuryService],
})
export class TreasuryModule {}
