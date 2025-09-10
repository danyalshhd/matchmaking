import { MinPriorityQueue } from '@datastructures-js/priority-queue';
import { Candidate } from 'src/interfaces/candidate.interface';

export class PriorityQueueHelper {
  static getTopMatches(
    candidates: { candidate: Candidate; compatibilityScore: number; retentionScore: number }[],
    topN: number,
  ): { candidate: any; compatibilityScore: number; retentionScore: number }[] {
    const queue = new MinPriorityQueue<{
      candidate: any;
      compatibilityScore: number;
      retentionScore: number;
    }>({
      compare: (a, b) => {
        // First compare by compatibilityScore (descending)
        if (b.compatibilityScore !== a.compatibilityScore) {
          return b.compatibilityScore - a.compatibilityScore;
        }
        // If compatibilityScore is the same, compare by retentionScore (descending)
        return b.retentionScore - a.retentionScore;
      },
    });

    for (const candidate of candidates) {
      queue.enqueue(candidate);

      // Keep only the top N matches
      if (queue.size() > topN) {
        queue.dequeue(); // Removes the lowest-priority item
      }
    }

    // Convert the queue to an array and sort in descending order
    const result: { candidate: any; compatibilityScore: number; retentionScore: number }[] = [];
    while (!queue.isEmpty()) {
      const item = queue.dequeue();
      if (item) {
        result.push(item); // Add non-null items to the result
      }
    }
    return result;
  }
}