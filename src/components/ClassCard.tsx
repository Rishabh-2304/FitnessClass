import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { FitnessClass } from '../types';

interface ClassCardProps {
  fitnessClass: FitnessClass;
  onBook: (classId: string) => void;
  isBooking: boolean;
}

export const ClassCard: React.FC<ClassCardProps> = ({
  fitnessClass,
  onBook,
  isBooking,
}) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return '#4CAF50';
      case 'Intermediate':
        return '#FF9800';
      case 'Advanced':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const spotsLeft = fitnessClass.maxCapacity - fitnessClass.currentEnrollment;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.className} numberOfLines={2}>
          {fitnessClass.name}
        </Text>
        <View
          style={[
            styles.levelBadge,
            { backgroundColor: getLevelColor(fitnessClass.level) },
          ]}
        >
          <Text style={styles.levelText}>{fitnessClass.level}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Instructor: </Text>
          {fitnessClass.instructorName}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Center: </Text>
          {fitnessClass.centerName}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Duration: </Text>
          {fitnessClass.duration} minutes
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Price: </Text>
          ₹{fitnessClass.price}
        </Text>
        <Text style={[styles.detailText, spotsLeft <= 3 && styles.lowSpots]}>
          <Text style={styles.label}>Spots left: </Text>
          {spotsLeft}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.bookButton,
          fitnessClass.isBooked && styles.bookedButton,
          isBooking && styles.bookingButton,
        ]}
        onPress={() => onBook(fitnessClass.id)}
        disabled={fitnessClass.isBooked || isBooking || spotsLeft === 0}
      >
        {isBooking ? (
          <ActivityIndicator color="white" size="small" />
        ) : (
          <Text style={styles.bookButtonText}>
            {fitnessClass.isBooked
              ? 'Already Booked'
              : spotsLeft === 0
              ? 'Class Full'
              : 'Quick Book'}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  className: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  details: {
    marginBottom: 12,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  lowSpots: {
    color: '#F44336',
    fontWeight: 'bold',
  },
  bookButton: {
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookedButton: {
    backgroundColor: '#4CAF50',
  },
  bookingButton: {
    backgroundColor: '#FFA726',
  },
  bookButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});