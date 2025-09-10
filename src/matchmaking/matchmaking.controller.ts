import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { MatchmakingService } from './matchmaking.service';

@Controller('matches')
export class MatchmakingController {
  constructor(private readonly matchmakingService: MatchmakingService) {}

  @Get(':userId')
  findMatches(@Param('userId', ParseIntPipe) userId: number) {
    return this.matchmakingService.findMatches(userId);
  }
}
