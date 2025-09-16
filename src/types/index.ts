export type ClassLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface FitnessClass {
  id: string;
  name: string;
  level: ClassLevel;
  instructorName: string;
  centerName: string;
  description?: string;
  duration: number; // in minutes
  maxCapacity: number;
  currentEnrollment: number;
  price: number;
  isBooked?: boolean;
}

export interface User {
  id: string;
  name: string;
  mobileNumber: string;
  avatar?: string;
  membershipCredits: number;
  city: string;
  joinedDate: string;
}

export interface BookingResult {
  success: boolean;
  message: string;
  classId?: string;
}