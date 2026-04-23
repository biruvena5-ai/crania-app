import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Voting, VotingResponse } from './entities/voting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Voting, VotingResponse])],
  controllers: [],
  providers: [],
  exports: [],
})
export class VotingModule {}
