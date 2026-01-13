import { ApiProperty } from '@nestjs/swagger';

export class UpdateProfileSummaryDto {
  @ApiProperty({
    example: 'Designed and developed scalable backend services using Node.js and NestJS. Managed PostgreSQL databases with Prisma ORM. Containerized applications using Docker and implemented CI/CD pipelines. Deployed on AWS and VPS.',
    description: 'The professional summary/objective text',
  })
  content: string;
}
