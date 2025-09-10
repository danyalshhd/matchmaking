import { ScoringHelper } from './scoring.helper';
import { Candidate } from '../interfaces/candidate.interface';

describe('ScoringHelper', () => {
  const mockUser: Candidate = {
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
  };

  const mockCandidate: Candidate = {
    ...mockUser,
    id: 2,
    name: 'Jane Doe',
    age: 28,
    interests: ['movies', 'travel'],
    diet: 'vegan',
    last_active: '30 days ago',
  };

  it('should calculate compatibility score', () => {
    const score = ScoringHelper.calculateCompatibility(mockUser, mockCandidate);
    expect(score).toBeGreaterThan(0);
  });

  it('should calculate retention score', () => {
    const score = ScoringHelper.calculateRetention(mockCandidate);
    expect(score).toBeLessThanOrEqual(100);
  });
});