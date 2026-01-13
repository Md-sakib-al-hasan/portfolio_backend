import { Module } from '@nestjs/common';
import { ProfileSummaryService } from './profile-summary.service';
import { ProfileSummaryController } from './profile-summary.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ProfileSummaryController],
  providers: [ProfileSummaryService],
})
export class ProfileSummaryModule {}
