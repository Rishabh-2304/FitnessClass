import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ClassCard } from '../components/ClassCard';
import { FitnessClass, ClassLevel } from '../types';
import { mockClasses, getUniqueInstructors } from '../data/mockData';
import { simulateBooking } from '../utils/booking';

export const HomeScreen: React.FC = () => {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [filteredClasses, setFilteredClasses] = useState<FitnessClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLevels, setSelectedLevels] = useState<ClassLevel[]>([]);
  const [selectedInstructor, setSelectedInstructor] = useState<string>('');
  const [showInstructorModal, setShowInstructorModal] = useState(false);
  const [bookingClassId, setBookingClassId] = useState<string | null>(null);
  const originalClassesRef = useRef<FitnessClass[]>([]);

  const levels: ClassLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
  const instructors = getUniqueInstructors();

  useEffect(() => {
    // Simulate loading state
    setTimeout(() => {
      setClasses(mockClasses);
      setFilteredClasses(mockClasses);
      originalClassesRef.current = [...mockClasses];
      setLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    applyFilters();
  }, [selectedLevels, selectedInstructor, classes]);

  const applyFilters = () => {
    let filtered = [...classes];

    if (selectedLevels.length > 0) {
      filtered = filtered.filter((cls) =>
        selectedLevels.includes(cls.level)
      );
    }

    if (selectedInstructor) {
      filtered = filtered.filter(
        (cls) => cls.instructorName === selectedInstructor
      );
    }

    setFilteredClasses(filtered);
  };

  const toggleLevelFilter = (level: ClassLevel) => {
    setSelectedLevels((prev) =>
      prev.includes(level)
        ? prev.filter((l) => l !== level)
        : [...prev, level]
    );
  };

  const clearFilters = () => {
    setSelectedLevels([]);
    setSelectedInstructor('');
  };

  const handleBook = async (classId: string) => {
    setBookingClassId(classId);
    
    // Optimistic update
    const updatedClasses = classes.map((cls) =>
      cls.id === classId ? { ...cls, isBooked: true } : cls
    );
    setClasses(updatedClasses);

    try {
      const result = await simulateBooking(classId);
      
      if (result.success) {
        Alert.alert('Success!', result.message);
      } else {
        // Rollback on failure
        Alert.alert('Booking Failed', result.message);
        const rolledBackClasses = classes.map((cls) =>
          cls.id === classId 
            ? { ...cls, isBooked: originalClassesRef.current.find(c => c.id === classId)?.isBooked || false }
            : cls
        );
        setClasses(rolledBackClasses);
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
      // Rollback on error
      setClasses(originalClassesRef.current);
    } finally {
      setBookingClassId(null);
    }
  };

  const getLevelColor = (level: ClassLevel, isSelected: boolean) => {
    if (!isSelected) return '#E0E0E0';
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading Classes...</Text>
      </View>
    );
  }

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>😔</Text>
      <Text style={styles.emptyTitle}>No classes found</Text>
      <Text style={styles.emptySubtitle}>
        Try adjusting your filters to see more classes
      </Text>
      <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
        <Text style={styles.clearButtonText}>Clear Filters</Text>
      </TouchableOpacity>
    </View>
  );

  const InstructorModal = () => (
    <Modal
      visible={showInstructorModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowInstructorModal(false)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setShowInstructorModal(false)}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Select Instructor</Text>
          <ScrollView style={styles.instructorList}>
            <TouchableOpacity
              style={styles.instructorItem}
              onPress={() => {
                setSelectedInstructor('');
                setShowInstructorModal(false);
              }}
            >
              <Text style={[
                styles.instructorItemText,
                !selectedInstructor && styles.selectedInstructorText
              ]}>
                All Instructors
              </Text>
            </TouchableOpacity>
            {instructors.map((instructor) => (
              <TouchableOpacity
                key={instructor}
                style={styles.instructorItem}
                onPress={() => {
                  setSelectedInstructor(instructor);
                  setShowInstructorModal(false);
                }}
              >
                <Text style={[
                  styles.instructorItemText,
                  selectedInstructor === instructor && styles.selectedInstructorText
                ]}>
                  {instructor}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse Classes</Text>
        <Text style={styles.headerSubtitle}>Find your perfect fitness journey</Text>
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <Text style={styles.filterLabel}>Level:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {levels.map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.filterChip,
                {
                  backgroundColor: getLevelColor(
                    level,
                    selectedLevels.includes(level)
                  ),
                },
              ]}
              onPress={() => toggleLevelFilter(level)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedLevels.includes(level) && styles.selectedFilterText,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.instructorFilterContainer}>
        <Text style={styles.filterLabel}>Instructor:</Text>
        <TouchableOpacity
          style={styles.instructorDropdown}
          onPress={() => setShowInstructorModal(true)}
        >
          <Text style={styles.instructorDropdownText}>
            {selectedInstructor || 'All Instructors'}
          </Text>
          <Text style={styles.dropdownArrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {(selectedLevels.length > 0 || selectedInstructor) && (
        <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
          <Text style={styles.clearFiltersText}>Clear All Filters</Text>
        </TouchableOpacity>
      )}

      {/* Classes List */}
      <FlatList
        data={filteredClasses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ClassCard
            fitnessClass={item}
            onBook={handleBook}
            isBooking={bookingClassId === item.id}
          />
        )}
        contentContainerStyle={filteredClasses.length === 0 && styles.emptyList}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />

      <InstructorModal />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  filtersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12,
    color: '#333',
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  filterChipText: {
    fontSize: 14,
    color: '#666',
  },
  selectedFilterText: {
    color: 'white',
    fontWeight: '600',
  },
  instructorFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: 'white',
  },
  instructorDropdown: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  instructorDropdownText: {
    fontSize: 14,
    color: '#333',
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#666',
  },
  clearFiltersButton: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  clearFiltersText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    maxHeight: '50%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  instructorList: {
    paddingHorizontal: 20,
  },
  instructorItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  instructorItemText: {
    fontSize: 16,
    color: '#333',
  },
  selectedInstructorText: {
    color: '#FF6B35',
    fontWeight: '600',
  },
});