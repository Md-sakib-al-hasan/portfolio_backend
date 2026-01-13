import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { SkillsModule } from './skills/skills.module';
import { ExperienceModule } from './experience/experience.module';
import { EducationModule } from './education/education.module';
import { CvModule } from './cv/cv.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    PrismaModule, 
    ProjectsModule, 
    SkillsModule, 
    ExperienceModule, 
    EducationModule, 
    CvModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
