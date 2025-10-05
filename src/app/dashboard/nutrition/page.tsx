'use client';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection, useFirestore, useUser, useMemoFirebase, useDoc } from '@/firebase';
import type { Meal, UserProfile } from '@/lib/types';
import { collection, doc, DocumentReference } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { format, isToday } from 'date-fns';
import { Bot, PlusCircle, Salad, Zap, Loader2 } from 'lucide-react';
import React, { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getPersonalizedMealSuggestions, PersonalizedMealSuggestionsInput } from '@/ai/flows/personalized-meal-suggestions';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
      Suggest Meals
    </Button>
  );
}

function MealRecommendation({ loggedMealsString, calorieGoal }: { loggedMealsString: string; calorieGoal: number }) {
  const mealSuggestionsAction = async (
    prevState: any,
    formData: FormData
  ): Promise<any> => {
    const input: PersonalizedMealSuggestionsInput = {
      dietaryPreferences: formData.get('dietaryPreferences') as string,
      calorieGoals: Number(formData.get('calorieGoals')),
      loggedMeals: formData.get('loggedMeals') as string,
    };
    return getPersonalizedMealSuggestions(input);
  };

  const [state, formAction] = useActionState(mealSuggestionsAction, null);


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          AI Meal Suggestions
        </CardTitle>
        <CardDescription>Get meal ideas based on your preferences and goals.</CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="dietaryPreferences">Dietary Preferences</Label>
            <Input id="dietaryPreferences" name="dietaryPreferences" defaultValue="None" />
          </div>
          <input type="hidden" name="calorieGoals" value={calorieGoal} />
          <input type="hidden" name="loggedMeals" value={loggedMealsString} />
          <SubmitButton />
        </CardContent>
      </form>
      {state && (
        <CardContent>
          <h3 className="font-semibold mb-2">Your Meal Suggestions:</h3>
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap rounded-md border bg-muted/50 p-4">
            {state.mealSuggestions}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function NutritionPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const mealsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/meals`);
  }, [firestore, user]);
  
  const userProfileRef = useMemoFirebase(() => {
      if(!user) return null;
      return doc(firestore, 'users', user.uid) as DocumentReference<UserProfile>;
  }, [firestore, user]);

  const { data: meals, isLoading: mealsLoading } = useCollection<Meal>(mealsQuery);
  const { data: userProfile, isLoading: profileLoading } = useDoc<UserProfile>(userProfileRef);

  const todayCalories = meals
    ?.filter(meal => isToday(new Date(meal.date)))
    .reduce((sum, meal) => sum + meal.calories, 0) || 0;
  
  const calorieGoal = userProfile?.calorieGoal ?? 2000;
  const calorieProgress = Math.min((todayCalories / calorieGoal) * 100, 100);

  const handleAddMeal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!mealsQuery) return;

    const formData = new FormData(e.currentTarget);
    const newMeal = {
      name: formData.get('name') as string,
      calories: Number(formData.get('calories')),
      type: formData.get('type') as 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack',
      date: new Date().toISOString(),
    };
    addDocumentNonBlocking(mealsQuery, newMeal);
    e.currentTarget.reset();
  };

  const loggedMealsString = meals?.map(m => `${m.name} (${m.calories} kcal)`).join(', ') || '';
  
  return (
    <>
      <PageHeader title="Nutrition" description="Track your meals and calorie intake." />
       <Card className="mb-8">
        <CardHeader>
          <CardTitle>Today's Calorie Goal</CardTitle>
          {profileLoading ? <Skeleton className='h-5 w-64 mt-1' /> : <CardDescription>You've consumed {todayCalories} of your {calorieGoal} kcal goal.</CardDescription>}
        </CardHeader>
        <CardContent>
          <Progress value={calorieProgress} />
        </CardContent>
      </Card>
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Log New Meal</CardTitle>
            </CardHeader>
            <form onSubmit={handleAddMeal}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Meal Name</Label>
                  <Input id="name" name="name" placeholder="e.g., Apple" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="calories">Calories (kcal)</Label>
                    <Input id="calories" name="calories" type="number" placeholder="95" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Meal Type</Label>
                    <Select name="type" defaultValue="Snack">
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Breakfast">Breakfast</SelectItem>
                        <SelectItem value="Lunch">Lunch</SelectItem>
                        <SelectItem value="Dinner">Dinner</SelectItem>
                        <SelectItem value="Snack">Snack</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Meal
                </Button>
              </CardContent>
            </form>
          </Card>
          <MealRecommendation loggedMealsString={loggedMealsString} calorieGoal={calorieGoal}/>
        </div>
        <div className="md:col-span-7 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Meal History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Meal</TableHead>
                    <TableHead>Calories</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mealsLoading && (
                    Array.from({length: 5}).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-12" /></TableCell>
                      </TableRow>
                    ))
                  )}
                  {meals?.map((meal) => (
                    <TableRow key={meal.id}>
                      <TableCell className="font-medium flex items-center gap-2"><Salad className="h-4 w-4 text-muted-foreground"/>{meal.name}</TableCell>
                      <TableCell>{meal.calories} kcal</TableCell>
                      <TableCell>{meal.type}</TableCell>
                      <TableCell>{format(new Date(meal.date), 'p')}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
