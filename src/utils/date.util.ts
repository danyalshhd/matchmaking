export class DateUtil {
    static parseLastActive(lastActive: string): number {
      if (lastActive === 'today') {
        return 0; // 0 days ago
      }
  
      const days = parseInt(lastActive.split(' ')[0], 10); // Extract the number of days
      return isNaN(days) ? Infinity : days; // Return Infinity if parsing fails
    }
  }