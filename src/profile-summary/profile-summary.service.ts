import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileSummaryDto } from './dto/update-profile-summary.dto';

@Injectable()
export class ProfileSummaryService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    // Ensure there is at least one summary record
    const count = await this.prisma.profileSummary.count();
    if (count === 0) {
      await this.prisma.profileSummary.create({
        data: {
          content: 'Designed and developed scalable backend services using Node.js and NestJS. Managed PostgreSQL databases with Prisma ORM. Containerized applications using Docker and implemented CI/CD pipelines. Deployed on AWS and VPS.',
        },
      });
    }
  }

  findAll() {
    return this.prisma.profileSummary.findFirst();
  }

  async update(updateProfileSummaryDto: UpdateProfileSummaryDto) {
    const summary = await this.prisma.profileSummary.findFirst();
    if (!summary) {
      return this.prisma.profileSummary.create({
        data: updateProfileSummaryDto,
      });
    }
    return this.prisma.profileSummary.update({
      where: { id: summary.id },
      data: updateProfileSummaryDto,
    });
  }
}
