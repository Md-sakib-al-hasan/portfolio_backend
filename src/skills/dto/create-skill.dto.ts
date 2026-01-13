import { ApiProperty } from '@nestjs/swagger';

export class CreateSkillDto {
  @ApiProperty({ example: 'NestJS' })
  name: string;

  @ApiProperty({ example: 'Backend' })
  category: string;

  @ApiProperty({ example: 90, required: false })
  proficiency?: number;
}
