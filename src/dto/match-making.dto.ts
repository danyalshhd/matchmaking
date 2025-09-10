import { IsInt, IsNotEmpty } from 'class-validator';

export class MatchmakingDto {
  @IsInt()
  @IsNotEmpty()
  userId: number;
}