import { Module } from '@nestjs/common';
import { MatchmakingService } from './matchmaking.service';
import { MatchmakingController } from './matchmaking.controller';
import { RedisService } from 'src/services/redis.service';

@Module({
  controllers: [MatchmakingController],
  providers: [MatchmakingService, RedisService],
})
export class MatchmakingModule {}