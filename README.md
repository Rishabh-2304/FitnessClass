# FitnessClass Booking App 🏋️‍♀️

An Expo React Native application for browsing and booking fitness/yoga classes in India. Built with TypeScript for type safety and better developer experience.

## 📱 Features

### Home Screen (Browse Classes)
- **Class List**: Browse through available yoga, fitness, and dance classes
- **Level Filters**: Filter classes by difficulty (Beginner, Intermediate, Advanced)
- **Instructor Filter**: Select specific instructors via dropdown menu
- **Quick Book**: One-tap booking with optimistic UI updates
- **Booking Simulation**: 
  - 85% success rate with confirmation
  - 15% failure rate with automatic rollback
- **Loading State**: Smooth loading animation on app start
- **Empty State**: Helpful message when no classes match filters

### Profile Screen
- **User Information**: Display name, mobile number, city, and join date
- **Editable Name**: Inline editing capability with validation
- **Membership Credits**: Visual display of available credits
- **Avatar**: Dynamic initials-based avatar
- **Membership Benefits**: List of available perks

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed automatically)
- Expo Go app on your mobile device (for testing)

### Installation

1. Clone the repository or extract the project files

2. Navigate to the project directory:
```bash
cd FitnessClassBooking
```

3. Install dependencies:
```bash
npm install
```

### Running the App

1. Start the development server:
```bash
npx expo start
```

2. Choose your preferred method to run the app:
   - **On Physical Device**: Scan the QR code with Expo Go app
   - **Android Emulator**: Press `a` in the terminal
   - **iOS Simulator**: Press `i` in the terminal (macOS only)
   - **Web Browser**: Press `w` in the terminal

## 🏗️ Project Structure

```
FitnessClassBooking/
├── src/
│   ├── components/
│   │   └── ClassCard.tsx       # Reusable class card component
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Main classes browse screen
│   │   └── ProfileScreen.tsx   # User profile screen
│   ├── data/
│   │   └── mockData.ts        # Mock data (Indian context)
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   └── utils/
│       ├── booking.ts         # Booking simulation logic
│       └── storage.ts         # AsyncStorage utilities
├── App.tsx                    # Main app component with navigation
├── package.json
└── README.md
```

## 💡 Design Decisions & Trade-offs

### Indian Context Implementation
- **Classes**: Focus on Yoga, Zumba, CrossFit, and Bollywood dance classes popular in India
- **Instructors**: Indian names representing diverse regional backgrounds
- **Centers**: Located in major Indian cities (Mumbai, Bangalore, Delhi NCR, Chennai, Pune)
- **Currency**: Prices displayed in Indian Rupees (₹)
- **Mobile Format**: Indian mobile number format (+91)

### Technical Choices

1. **State Management**: Used React's built-in useState and useRef for simplicity
   - Trade-off: Could use Redux/Context API for larger apps
   - Benefit: Simpler implementation for this scope

2. **Navigation**: React Navigation with bottom tabs
   - Clean, native-like navigation experience
   - Easy to extend with more screens

3. **Optimistic Updates**: Immediate UI feedback on booking
   - Better user experience
   - Proper rollback on failure

4. **TypeScript**: Strong typing throughout
   - Better IDE support
   - Fewer runtime errors
   - Self-documenting code

5. **AsyncStorage**: Local persistence for user data
   - Simple solution for offline capability
   - No backend required

### UI/UX Considerations

- **Filter Chips**: Visual, touch-friendly filtering
- **Modal for Instructor Selection**: Clean dropdown alternative
- **Color Coding**: Different colors for class levels (Green=Beginner, Orange=Intermediate, Red=Advanced)
- **Loading States**: Prevents user confusion during data fetch
- **Empty States**: Clear guidance when no results
- **Toast/Alert Messages**: Native feedback for user actions

## 🎯 Functionality Highlights

### Booking Flow
1. User taps "Quick Book" button
2. Optimistic update shows class as booked immediately
3. Simulated API call (1 second delay)
4. 85% success: Confirmation message
5. 15% failure: Rollback with error message

### Filter System
- Multiple level selections possible
- Single instructor selection
- Filters apply immediately
- Clear all filters option available

### Profile Editing
- Tap edit icon next to name
- Modal with text input appears
- Validation (minimum 2 characters)
- Persisted locally using AsyncStorage

## 📊 Performance Considerations

- **FlatList**: Efficient rendering of large class lists
- **Lazy Loading**: Screens load only when navigated to
- **Optimized Re-renders**: Careful use of useEffect dependencies
- **Async Operations**: Non-blocking UI during bookings

## 🧪 Testing the App

### Key Scenarios to Test:

1. **Filters**:
   - Select different level combinations
   - Choose different instructors
   - Clear filters when no results

2. **Booking**:
   - Book multiple classes quickly
   - Experience both success and failure cases
   - Check that booked classes persist

3. **Profile**:
   - Edit name with valid input
   - Try invalid input (empty/single character)
   - Check persistence after app restart

## 🎨 Customization

The app uses a warm color scheme suitable for fitness/wellness:
- Primary: `#FF6B35` (Orange)
- Success: `#4CAF50` (Green)
- Warning: `#FF9800` (Amber)
- Error: `#F44336` (Red)

## 📝 Notes

- Mock data is hardcoded but structured to easily integrate with a real API
- Booking state is session-based (resets on app restart)
- User profile changes persist using AsyncStorage
- All monetary values are in Indian Rupees (INR)
- Time durations are in minutes
- The app follows Material Design principles adapted for Indian users

## 🚧 Future Enhancements

- Real API integration
- Payment gateway integration
- Class scheduling/calendar view
- Push notifications for class reminders
- Social features (reviews, ratings)
- Multi-language support (Hindi, regional languages)
- Class search functionality
- Booking history
- Referral system
- Integration with fitness wearables

## 📄 License

This project is created as part of an internship test assignment.

---

Built with ❤️ for the Indian fitness community