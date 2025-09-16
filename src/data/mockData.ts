import { FitnessClass, User } from '../types';

export const mockClasses: FitnessClass[] = [
  {
    id: '1',
    name: 'Hatha Yoga for Beginners',
    level: 'Beginner',
    instructorName: 'Priya Sharma',
    centerName: 'Ananda Yoga Studio - Mumbai',
    description: 'Perfect introduction to yoga with basic asanas and breathing techniques',
    duration: 60,
    maxCapacity: 20,
    currentEnrollment: 12,
    price: 500,
    isBooked: false
  },
  {
    id: '2',
    name: 'Power Vinyasa Flow',
    level: 'Advanced',
    instructorName: 'Arjun Reddy',
    centerName: 'FitIndia Gym - Bangalore',
    description: 'Dynamic flow practice for strength and flexibility',
    duration: 90,
    maxCapacity: 15,
    currentEnrollment: 14,
    price: 800,
    isBooked: false
  },
  {
    id: '3',
    name: 'Zumba Fitness Party',
    level: 'Intermediate',
    instructorName: 'Neha Patel',
    centerName: 'Dance Fit Studio - Delhi NCR',
    description: 'High-energy dance workout with Bollywood and Latin beats',
    duration: 45,
    maxCapacity: 30,
    currentEnrollment: 25,
    price: 600,
    isBooked: true
  },
  {
    id: '4',
    name: 'Pranayama & Meditation',
    level: 'Beginner',
    instructorName: 'Swami Raghavendra',
    centerName: 'Vedic Wellness Center - Chennai',
    description: 'Ancient breathing techniques and mindfulness meditation',
    duration: 45,
    maxCapacity: 25,
    currentEnrollment: 18,
    price: 400,
    isBooked: false
  },
  {
    id: '5',
    name: 'CrossFit Challenge',
    level: 'Advanced',
    instructorName: 'Vikram Singh',
    centerName: 'FitIndia Gym - Bangalore',
    description: 'High-intensity functional fitness training',
    duration: 60,
    maxCapacity: 12,
    currentEnrollment: 10,
    price: 1000,
    isBooked: false
  },
  {
    id: '6',
    name: 'Iyengar Yoga Alignment',
    level: 'Intermediate',
    instructorName: 'Kavitha Iyer',
    centerName: 'Ananda Yoga Studio - Mumbai',
    description: 'Focus on precise alignment with props',
    duration: 75,
    maxCapacity: 18,
    currentEnrollment: 15,
    price: 700,
    isBooked: false
  },
  {
    id: '7',
    name: 'Bollywood Dance Fitness',
    level: 'Beginner',
    instructorName: 'Ranbir Kaur',
    centerName: 'Dance Fit Studio - Delhi NCR',
    description: 'Fun cardio workout with popular Bollywood songs',
    duration: 50,
    maxCapacity: 35,
    currentEnrollment: 28,
    price: 550,
    isBooked: true
  },
  {
    id: '8',
    name: 'Ashtanga Primary Series',
    level: 'Advanced',
    instructorName: 'Priya Sharma',
    centerName: 'Ananda Yoga Studio - Mumbai',
    description: 'Traditional Mysore-style self-practice',
    duration: 120,
    maxCapacity: 10,
    currentEnrollment: 8,
    price: 1200,
    isBooked: false
  },
  {
    id: '9',
    name: 'Pilates Core Strength',
    level: 'Intermediate',
    instructorName: 'Anjali Mehta',
    centerName: 'Wellness First - Pune',
    description: 'Mat Pilates for core stability and strength',
    duration: 55,
    maxCapacity: 20,
    currentEnrollment: 16,
    price: 650,
    isBooked: false
  },
  {
    id: '10',
    name: 'Kids Yoga & Mindfulness',
    level: 'Beginner',
    instructorName: 'Kavitha Iyer',
    centerName: 'Vedic Wellness Center - Chennai',
    description: 'Playful yoga session for children aged 6-12',
    duration: 40,
    maxCapacity: 15,
    currentEnrollment: 10,
    price: 350,
    isBooked: false
  },
  {
    id: '11',
    name: 'Therapeutic Yoga',
    level: 'Beginner',
    instructorName: 'Swami Raghavendra',
    centerName: 'Vedic Wellness Center - Chennai',
    description: 'Gentle yoga for stress relief and healing',
    duration: 60,
    maxCapacity: 12,
    currentEnrollment: 9,
    price: 600,
    isBooked: false
  },
  {
    id: '12',
    name: 'HIIT Bootcamp',
    level: 'Advanced',
    instructorName: 'Vikram Singh',
    centerName: 'FitIndia Gym - Bangalore',
    description: 'Intense interval training for maximum results',
    duration: 45,
    maxCapacity: 20,
    currentEnrollment: 18,
    price: 750,
    isBooked: false
  }
];

export const mockUser: User = {
  id: 'user1',
  name: 'Rahul Kumar',
  mobileNumber: '+91 98765 43210',
  membershipCredits: 8,
  city: 'Mumbai',
  joinedDate: 'January 2024'
};

// Get unique instructors for filter dropdown
export const getUniqueInstructors = (): string[] => {
  const instructors = [...new Set(mockClasses.map(cls => cls.instructorName))];
  return instructors.sort();
};