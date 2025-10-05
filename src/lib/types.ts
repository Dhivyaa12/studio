export type Workout = {
  id: string;
  name: string;
  duration: number; // in minutes
  intensity: 'Low' | 'Medium' | 'High';
  date: string; // ISO string
  notes?: string;
};

export type Meal = {
  id: string;
  name: string;
  calories: number;
  date: string; // ISO string
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
};

export type Goal = {
  id: string;
  name: string;
  description: string;
  targetValue: number;
  currentValue: number;
  startDate: string; // ISO string
  endDate: string; // ISO string
};

export type Achievement = {
  id:string;
  name: string;
  description: string;
  dateEarned: string; // ISO string
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePictureUrl?: string;
  height?: number; // in cm
  weight?: number; // in kg
  calorieGoal?: number;
  dateOfBirth?: string;
};

export type Sleep = {
  id: string;
  date: string; // ISO string
  duration: number; // in hours
  quality: 'Poor' | 'Fair' | 'Good' | 'Excellent';
};
