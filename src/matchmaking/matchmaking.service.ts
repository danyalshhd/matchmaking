import { Injectable, NotFoundException } from '@nestjs/common';
import { Candidate } from '../interfaces/candidate.interface';
import { rawProfiles } from '../data/dating_profiles_updated';
import { ScoringHelper } from '../helpers/scoring.helper';
import { PriorityQueueHelper } from '../helpers/priority-queue.helper';
import { RedisService } from '../services/redis.service';
import { ResponseUtil } from '../utils/response.util';

@Injectable()
export class MatchmakingService {
  private candidates: Candidate[];

  constructor(private readonly redisService: RedisService) {
    this.candidates = rawProfiles as Candidate[];
  }

  async findMatches(userId: number): Promise<{ 
    status: string;
    message: string;
    error: string | null;
    data: {
      candidate: Candidate;
      compatibilityScore: number;
      retentionScore: number;
    }[] | null; 
  }> {
    // Check Redis cache first
    const cachedMatches = await this.redisService.get(`matches:${userId}`);
    if (cachedMatches) {
      return ResponseUtil.success('Matches retrieved from cache', cachedMatches);
    }

    // Find the user by ID
    const user = this.candidates.find((candidate) => candidate.id === userId);
    if (!user) {
      return ResponseUtil.error(
        'User not found',
        'User with the given ID does not exist',
      );
    }

    // Calculate scores for all candidates
    const scoredCandidates = this.candidates
      .filter((candidate) => this.filterCandidatesByGender(user, candidate))
      .map((candidate: Candidate) => ({
        candidate,
        compatibilityScore: ScoringHelper.calculateCompatibility(user, candidate),
        retentionScore: ScoringHelper.calculateRetention(candidate),
      }));

    // Use the priority queue to get the top 5 matches
    const topMatches = PriorityQueueHelper.getTopMatches(scoredCandidates, 5);

    // Cache the result in Redis for 1 hour
    await this.redisService.set(`matches:${userId}`, topMatches, 3600);

    return ResponseUtil.success('Matches calculated successfully', topMatches);
  }

  private filterCandidatesByGender(user: Candidate, candidate: Candidate): boolean {
    if (candidate.id === user.id) return false;
    if ((user.gender === 'male' && candidate.gender !== 'female') ||
        (user.gender === 'female' && candidate.gender !== 'male')) {
      return false;
    }
    return true;
  }
}