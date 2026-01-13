import { ApiProperty } from '@nestjs/swagger';

export class CreateExperienceDto {
  @ApiProperty({ example: 'Betopia Group' })
  company: string;

  @ApiProperty({ example: 'Backend Developer' })
  role: string;

  @ApiProperty({ example: 'Developed scalable backend services using NestJS.', required: false })
  description?: string;

  @ApiProperty({ example: '2025-10-01T00:00:00.000Z' })
  startDate: Date | string;

  @ApiProperty({ example: null, required: false })
  endDate?: Date | string;

  @ApiProperty({ example: true, required: false })
  current?: boolean;
}
