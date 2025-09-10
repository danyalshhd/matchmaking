import { Candidate } from '../interfaces/candidate.interface';
import { DateUtil } from '../utils/date.util';

export class ScoringHelper {
  static calculateCompatibility(user: Candidate, candidate: Candidate): number {
    let score = 0;

    // Shared interests
    const sharedCount = user.interests.filter((interest) =>
      candidate.interests.includes(interest),
    ).length;
    const shareMax = Math.max(user.interests.length, 1); 
    const sharedScore = (sharedCount / shareMax) * 10; 
    score += sharedScore;

    // Age preference
    if (
      candidate.age >= user.preferred_age_range[0] &&
      candidate.age <= user.preferred_age_range[1]
    ) {
      score += 20;
    }

    // Lifestyle compatibility
    if (user.diet === candidate.diet) score += 10;
    if (user.smoker === candidate.smoker) score += 5;
    if (user.drinker === candidate.drinker) score += 5;

    // Payment status (VIP > Premium > Free)
    const paymentWeights = { free: 1, premium: 2, vip: 3 };
    score += paymentWeights[candidate.payment_status] * 10;

    // Activity level (recent activity is better)
    const lastActiveDays = DateUtil.parseLastActive(candidate.last_active);
    if (lastActiveDays <= 7) {
      score += 20; 
    } else if (lastActiveDays <= 30) {
      score += 10; 
    } else if (lastActiveDays <= 60) {
      score += 5; 
    } else {
      score += 0; 
    }

    return score;
  }

  static calculateRetention(candidate: Candidate): number {
    let score = 0;

    score += candidate.likes_received * 0.2;
    score += candidate.matches * 0.3;
    score += candidate.dates_gone_on * 0.5;

    return Math.min(score, 100);
  }
}