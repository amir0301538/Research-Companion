import { Injectable, NotFoundException } from '@nestjs/common';
import { TEAM } from './team.data';

@Injectable()
export class TeamService {
  findAll() {
    return TEAM;
  }
  findOne(id: string) {
    const member = TEAM.find((item) => item.id === id);
    if (!member) throw new NotFoundException('Team member not found');
    return member;
  }
}
