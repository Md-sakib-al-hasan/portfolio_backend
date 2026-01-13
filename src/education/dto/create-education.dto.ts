import { ApiProperty } from '@nestjs/swagger';

export class CreateEducationDto {
  @ApiProperty({ example: 'Daffodil International University' })
  institution: string;

  @ApiProperty({ example: 'Bachelor of Science in Computer Science and Engineering' })
  degree: string;

  @ApiProperty({ example: '2020-01-01T00:00:00.000Z' })
  startDate: string | Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  endDate?: string | Date;

  @ApiProperty({ example: 'Dhaka, Bangladesh' })
  location?: string;
}
