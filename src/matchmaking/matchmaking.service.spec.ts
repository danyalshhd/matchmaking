import { Test, TestingModule } from '@nestjs/testing';
import { MatchmakingService } from './matchmaking.service';
import { RedisService } from '../services/redis.service';
import { ScoringHelper } from '../helpers/scoring.helper';
import { PriorityQueueHelper } from '../helpers/priority-queue.helper';
import { Candidate } from '../interfaces/candidate.interface';
import { NotFoundException } from '@nestjs/common';

describe('MatchmakingService', () => {
  let service: MatchmakingService;
  let redisService: RedisService;

  const mockCandidates: Candidate[] = [
    {
      id: 1,
      name: 'John Doe',
      age: 30,
      gender: 'male',
      location: { city: 'New York', country: 'USA' },
      interests: ['sports', 'music'],
      diet: 'vegetarian',
      smoker: false,
      drinker: "none",
      pets: ['dog'],
      looking_for: 'friendship',
      preferred_age_range: [25, 35],
      bio: 'I love hiking.',
      payment_status: 'premium',
      last_active: '7 days ago',
      likes_received: 50,
      likes_sent: 30,
      matches: 10,
      dates_gone_on: 5,
    },
    {
      id: 2,
      name: 'Jane Doe',
      age: 28,
      gender: 'female',
      location: { city: 'Los Angeles', country: 'USA' },
      interests: ['movies', 'travel'],
      diet: 'vegan',
      smoker: false,
      drinker: "regular",
      pets: ['cat'],
      looking_for: 'relationship',
      preferred_age_range: [27, 35],
      bio: 'I enjoy traveling.',
      payment_status: 'vip',
      last_active: 'today',
      likes_received: 70,
      likes_sent: 40,
      matches: 15,
      dates_gone_on: 8,
    },
  ];

  const mockRedisService = {
    get: jest.fn(),
    set: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MatchmakingService,
        { provide: RedisService, useValue: mockRedisService },
      ],
    }).compile();

    service = module.get<MatchmakingService>(MatchmakingService);
    redisService = module.get<RedisService>(RedisService);

    // Mock candidates
    (service as any).candidates = mockCandidates;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return cached matches if available', async () => {
    const cachedMatches = [{ candidate: mockCandidates[1], compatibilityScore: 90, retentionScore: 80 }];
    mockRedisService.get.mockResolvedValue(cachedMatches);

    const result = await service.findMatches(1);

    expect(redisService.get).toHaveBeenCalledWith('matches:1');
    expect(result).toEqual({status: "success", message: "Matches retrieved from cache", error: null, data: cachedMatches});
  });

  it('should calculate matches and cache the result if no cache exists', async () => {
    mockRedisService.get.mockResolvedValue(null);
    mockRedisService.set.mockResolvedValue(null);

    const result = await service.findMatches(1);

    expect(redisService.get).toHaveBeenCalledWith('matches:1');
    expect(redisService.set).toHaveBeenCalledWith(
      'matches:1',
      expect.any(Array),
      3600,
    );
    expect(result.status).toBe('success');
    expect(result.message).toBe('Matches calculated successfully');
    expect(result.error).toBeNull();
    expect(result.data).toHaveLength(1);
    expect(result.data && result.data[0]?.candidate.id).toBe(2);
  });

  it('should throw NotFoundException if user is not found', async () => {
    const result = await service.findMatches(999);

    expect(result).toEqual({
        status: "error",
        message: "User not found",
        error: "User with the given ID does not exist",
        data: null,
    })
  });
});
