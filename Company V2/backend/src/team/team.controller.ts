import { Controller, Get, Param } from '@nestjs/common';
import { TeamService } from './team.service';
import { Throttle } from '@nestjs/throttler';

@Controller('team')
@Throttle({ default: { limit: 120, ttl: 60000 } })
export class TeamController {
  constructor(private readonly team: TeamService) {}
  @Get() findAll() {
    return this.team.findAll();
  }
  @Get(':memberId') findOne(@Param('memberId') id: string) {
    return this.team.findOne(id);
  }
}
