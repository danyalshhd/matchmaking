import { Test, TestingModule } from '@nestjs/testing';
import { MatchmakingController } from './matchmaking.controller';
import { MatchmakingService } from './matchmaking.service';

describe('MatchmakingController', () => {
  let controller: MatchmakingController;
  let service: MatchmakingService;

  const mockMatchmakingService = {
    findMatches: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MatchmakingController],
      providers: [
        { provide: MatchmakingService, useValue: mockMatchmakingService },
      ],
    }).compile();

    controller = module.get<MatchmakingController>(MatchmakingController);
    service = module.get<MatchmakingService>(MatchmakingService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findMatches and return the result', async () => {
    const mockMatches = [{ candidate: { id: 2 }, compatibilityScore: 90, retentionScore: 80 }];
    mockMatchmakingService.findMatches.mockResolvedValue(mockMatches);

    const result = await controller.findMatches(1);

    expect(service.findMatches).toHaveBeenCalledWith(1);
    expect(result).toEqual(mockMatches);
  });
});