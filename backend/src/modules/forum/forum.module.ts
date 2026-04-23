// Forum Module
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ForumPost, ForumComment } from './entities/forum.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ForumPost, ForumComment])],
  controllers: [],
  providers: [],
  exports: [],
})
export class ForumModule {}
