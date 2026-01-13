import { ApiProperty } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'E-Commerce Backend' })
  title: string;

  @ApiProperty({ example: 'Scalable microservices architecture for an e-commerce platform.' })
  description: string;

  @ApiProperty({ example: 'https://example.com/image.jpg', required: false })
  imageUrl?: string;

  @ApiProperty({ example: 'https://github.com/SouravChowdhuryRimel', required: false })
  link?: string;

  @ApiProperty({ example: ['NestJS', 'Microservices', 'Redis'], required: false })
  tags?: string[];
}
