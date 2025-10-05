export type Workout = {
  id: string;
  type: string;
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
  title: string;
  target: number;
  current: number;
  unit: string; // e.g., 'kg', 'workouts', 'calories'
  deadline: string; // ISO string
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  date: string; // ISO string
};

export type User = {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string;
  height: number; // in cm
  weight: number; // in kg
  calorieGoal: number;
};
