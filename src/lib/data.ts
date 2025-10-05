import type { Workout, Meal, Goal, Achievement, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

export const sampleUser: User = {
  id: 'user1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  profilePictureUrl: userAvatar?.imageUrl ?? 'https://picsum.photos/seed/user1/100/100',
  height: 175,
  weight: 70,
  calorieGoal: 2200,
};

export const sampleWorkouts: Workout[] = [
  { id: 'w1', type: 'Running', duration: 30, intensity: 'Medium', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Felt great!' },
  { id: 'w2', type: 'Weightlifting', duration: 60, intensity: 'High', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'w3', type: 'Yoga', duration: 45, intensity: 'Low', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Morning session.' },
  { id: 'w4', type: 'Cycling', duration: 50, intensity: 'Medium', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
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
  { id: 'g1', title: 'Lose Weight', target: 68, current: 70, unit: 'kg', deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'g2', title: 'Complete Workouts', target: 10, current: 4, unit: 'workouts', deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'g3', title: 'Run a 5k', target: 5, current: 2.5, unit: 'km', deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString() },
];

export const sampleAchievements: Achievement[] = [
  { id: 'a1', title: 'First Workout', description: 'Completed your first workout!', icon: 'Award', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'a2', title: 'Workout Streak', description: '3 workouts in a week.', icon: 'Flame', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'a3', title: 'Calorie Conscious', description: 'Logged meals for 3 days.', icon: 'Salad', date: new Date().toISOString() },
  { id: 'a4', title: 'Goal Setter', description: 'Set your first fitness goal.', icon: 'Trophy', date: new Date().toISOString() },
];
