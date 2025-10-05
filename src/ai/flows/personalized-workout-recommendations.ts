'use server';

/**
 * @fileOverview Provides personalized workout recommendations based on user fitness goals and workout history.
 *
 * - getPersonalizedWorkoutRecommendations - A function that generates workout recommendations.
 * - PersonalizedWorkoutRecommendationsInput - The input type for the getPersonalizedWorkoutRecommendations function.
 * - PersonalizedWorkoutRecommendationsOutput - The return type for the getPersonalizedWorkoutRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutRecommendationsInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe('The user fitness goals. e.g., lose weight, gain muscle, improve endurance.'),
  workoutHistory: z
    .string()
    .describe(
      'A summary of the user workout history, including types of exercises, frequency, duration, and intensity. e.g., ran 3 miles, lifted weights for 1 hour'
    ),
  userPreferences: z
    .string()
    .optional()
    .describe(
      'Any specific workout preferences of the user, such as preferred exercise types or equipment availability. e.g., prefers cardio, limited access to weights'
    ),
});
export type PersonalizedWorkoutRecommendationsInput = z.infer<
  typeof PersonalizedWorkoutRecommendationsInputSchema
>;

const PersonalizedWorkoutRecommendationsOutputSchema = z.object({
  workoutRecommendations: z
    .string()
    .describe(
      'A list of personalized workout recommendations, including exercise names, sets, reps, and any relevant notes or modifications.'
    ),
});
export type PersonalizedWorkoutRecommendationsOutput = z.infer<
  typeof PersonalizedWorkoutRecommendationsOutputSchema
>;

export async function getPersonalizedWorkoutRecommendations(
  input: PersonalizedWorkoutRecommendationsInput
): Promise<PersonalizedWorkoutRecommendationsOutput> {
  return personalizedWorkoutRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutRecommendationsPrompt',
  input: {schema: PersonalizedWorkoutRecommendationsInputSchema},
  output: {schema: PersonalizedWorkoutRecommendationsOutputSchema},
  prompt: `You are a personal fitness trainer. Provide personalized workout recommendations based on the user's fitness goals, workout history and user preferences (if any).

Fitness Goals: {{{fitnessGoals}}}
Workout History: {{{workoutHistory}}}
User Preferences: {{{userPreferences}}}

Workout Recommendations:`,
});

const personalizedWorkoutRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutRecommendationsFlow',
    inputSchema: PersonalizedWorkoutRecommendationsInputSchema,
    outputSchema: PersonalizedWorkoutRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
