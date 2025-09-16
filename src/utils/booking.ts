import { BookingResult } from '../types';

// Simulate booking with 15% failure rate
export const simulateBooking = async (classId: string): Promise<BookingResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const random = Math.random();
      const success = random > 0.15; // 85% success rate

      if (success) {
        resolve({
          success: true,
          message: 'Class booked successfully! 🎉',
          classId
        });
      } else {
        resolve({
          success: false,
          message: 'Booking failed! Please try again. 😔',
          classId
        });
      }
    }, 1000); // Simulate network delay
  });
};