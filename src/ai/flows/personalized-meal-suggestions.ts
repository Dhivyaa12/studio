'use server';

/**
 * @fileOverview A personalized meal suggestion AI agent.
 *
 * - getPersonalizedMealSuggestions - A function that returns personalized meal suggestions.
 * - PersonalizedMealSuggestionsInput - The input type for the getPersonalizedMealSuggestions function.
 * - PersonalizedMealSuggestionsOutput - The return type for the getPersonalizedMealSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMealSuggestionsInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('The dietary preferences of the user, e.g. vegetarian, vegan, gluten-free.'),
  calorieGoals: z.number().describe('The daily calorie goals of the user.'),
  loggedMeals: z
    .string()
    .describe(
      'A list of the meals the user has logged, with details like ingredients and calories.'
    ),
});
export type PersonalizedMealSuggestionsInput = z.infer<
  typeof PersonalizedMealSuggestionsInputSchema
>;

const PersonalizedMealSuggestionsOutputSchema = z.object({
  mealSuggestions: z
    .string()
    .describe(
      'A list of meal suggestions tailored to the user, including recipes and nutritional information.'
    ),
});
export type PersonalizedMealSuggestionsOutput = z.infer<
  typeof PersonalizedMealSuggestionsOutputSchema
>;

export async function getPersonalizedMealSuggestions(
  input: PersonalizedMealSuggestionsInput
): Promise<PersonalizedMealSuggestionsOutput> {
  return personalizedMealSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMealSuggestionsPrompt',
  input: {schema: PersonalizedMealSuggestionsInputSchema},
  output: {schema: PersonalizedMealSuggestionsOutputSchema},
  prompt: `You are a personal nutrition assistant. You will provide meal suggestions to the user based on their dietary preferences, calorie goals, and logged meals.

Dietary Preferences: {{{dietaryPreferences}}}
Calorie Goals: {{{calorieGoals}}}
Logged Meals: {{{loggedMeals}}}

Provide a list of meal suggestions, including recipes and nutritional information.`,
});

const personalizedMealSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedMealSuggestionsFlow',
    inputSchema: PersonalizedMealSuggestionsInputSchema,
    outputSchema: PersonalizedMealSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
