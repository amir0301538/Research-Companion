import { NotFoundException } from '@nestjs/common';
import { TeamService } from './team.service';

describe('TeamService', () => {
  const service = new TeamService();
  it('keeps each verified responsibility with the correct member', () => {
    expect(
      service.findOne('syed-agha-shah-hussain').responsibilities,
    ).toContain('Full-stack web application development');
    expect(service.findOne('muhammad-aamir').responsibilities).toContain(
      'Database management',
    );
    expect(service.findOne('abdullah-ahmed').responsibilities).toContain(
      'Mobile application development',
    );
  });
  it('rejects unknown members', () =>
    expect(() => service.findOne('../private')).toThrow(NotFoundException));
});
