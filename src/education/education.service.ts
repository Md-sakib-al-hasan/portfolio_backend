import { Injectable } from '@nestjs/common';
import { CreateEducationDto } from './dto/create-education.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class EducationService {
  create(createEducationDto: CreateEducationDto) {
    return prisma.education.create({
      data: {
        ...createEducationDto,
        startDate: new Date(createEducationDto.startDate),
        endDate: createEducationDto.endDate ? new Date(createEducationDto.endDate) : null,
      },
    });
  }

  findAll() {
    return prisma.education.findMany({
      orderBy: { startDate: 'desc' },
    });
  }

  findOne(id: number) {
    return prisma.education.findUnique({ where: { id } });
  }

  update(id: number, updateEducationDto: UpdateEducationDto) {
    return prisma.education.update({
      where: { id },
      data: {
        ...updateEducationDto,
        startDate: updateEducationDto.startDate ? new Date(updateEducationDto.startDate) : undefined,
        endDate: updateEducationDto.endDate ? new Date(updateEducationDto.endDate) : undefined,
      },
    });
  }

  remove(id: number) {
    return prisma.education.delete({ where: { id } });
  }
}
