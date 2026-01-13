import { Controller, Get, Body, Patch } from '@nestjs/common';
import { ProfileSummaryService } from './profile-summary.service';
import { UpdateProfileSummaryDto } from './dto/update-profile-summary.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('profile-summary')
@Controller('profile-summary')
export class ProfileSummaryController {
  constructor(private readonly profileSummaryService: ProfileSummaryService) {}

  @Get()
  @ApiOperation({ summary: 'Get current professional summary' })
  findAll() {
    return this.profileSummaryService.findAll();
  }

  @Patch()
  @ApiOperation({ summary: 'Update professional summary' })
  update(@Body() updateProfileSummaryDto: UpdateProfileSummaryDto) {
    return this.profileSummaryService.update(updateProfileSummaryDto);
  }
}
