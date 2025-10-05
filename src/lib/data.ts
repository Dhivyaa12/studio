import type { Workout, Meal, Goal, Achievement, UserProfile } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

export const sampleUser: UserProfile = {
  id: 'user1',
  firstName: 'Alex',
  lastName: 'Doe',
  email: 'alex.doe@example.com',
  profilePictureUrl: userAvatar?.imageUrl ?? 'https://picsum.photos/seed/user1/100/100',
  height: 175,
  weight: 70,
  calorieGoal: 2200,
};

export const sampleWorkouts: Workout[] = [
  { id: 'w1', name: 'Running', duration: 30, intensity: 'Medium', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Felt great!' },
  { id: 'w2', name: 'Weightlifting', duration: 60, intensity: 'High', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'w3', name: 'Yoga', duration: 45, intensity: 'Low', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Morning session.' },
  { id: 'w4', name: 'Cycling', duration: 50, intensity: 'Medium', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
];

export const sampleMeals: Meal[] = [
  { id: 'm1', name: 'Oatmeal with berries', calories: 350, date: new Date().toISOString(), type: 'Breakfast' },
  { id: 'm2', name: 'Grilled Chicken Salad', calories: 500, date: new Date().toISOString(), type: 'Lunch' },
  { id: 'm3', name: 'Protein Shake', calories: 250, date: new Date().toISOString(), type: 'Snack' },
  { id: 'm4', name: 'Salmon with Veggies', calories: 600, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), type: 'Dinner' },
  { id: 'm5', name: 'Chicken Breast', calories: 450, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), type: 'Dinner' },
  { id: 'm6', name: 'Avocado Toast', calories: 300, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), type: 'Breakfast' },
];

export const sampleGoals: Goal[] = [
  { id: 'g1', name: 'Lose Weight', targetValue: 68, currentValue: 70, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), description: "Lose 2 kgs" },
  { id: 'g2', name: 'Complete Workouts', targetValue: 10, currentValue: 4, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), description: "Complete 10 workouts this month" },
  { id: 'g3', name: 'Run a 5k', targetValue: 5, currentValue: 2.5, startDate: new Date().toISOString(), endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(), description: "Run a full 5k" },
];

export const sampleAchievements: Achievement[] = [
  { id: 'a1', name: 'First Workout', description: 'Completed your first workout!', dateEarned: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'a2', name: 'Workout Streak', description: '3 workouts in a week.', dateEarned: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'a3', name: 'Calorie Conscious', description: 'Logged meals for 3 days.', dateEarned: new Date().toISOString() },
  { id: 'a4', name: 'Goal Setter', description: 'Set your first fitness goal.', dateEarned: new Date().toISOString() },
];