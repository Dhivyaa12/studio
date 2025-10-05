'use client';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { sampleWorkouts } from '@/lib/data';
import type { Workout } from '@/lib/types';
import { format } from 'date-fns';
import { Dumbbell, PlusCircle, Bot, Zap, Loader2 } from 'lucide-react';
import React, { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { getPersonalizedWorkoutRecommendations } from '@/ai/flows/personalized-workout-recommendations';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Zap className="mr-2 h-4 w-4" />}
      Generate Plan
    </Button>
  );
}

function WorkoutRecommendation() {
  const [state, formAction] = useFormState(getPersonalizedWorkoutRecommendations, null);

  const workoutHistoryString = sampleWorkouts
    .slice(0, 5)
    .map(w => `${w.type} (${w.duration} mins, ${w.intensity} intensity)`)
    .join(', ');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          AI Workout Recommendations
        </CardTitle>
        <CardDescription>Get a workout plan tailored to your goals.</CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fitnessGoals">Primary Fitness Goal</Label>
            <Input id="fitnessGoals" name="fitnessGoals" placeholder="e.g., build muscle, lose weight" defaultValue="Build muscle and improve cardio" />
          </div>
          <input type="hidden" id="workoutHistory" name="workoutHistory" value={workoutHistoryString} />
          <input type="hidden" id="userPreferences" name="userPreferences" value="Prefers a mix of cardio and weightlifting." />
          <SubmitButton />
        </CardContent>
      </form>
      {state && (
        <CardContent>
          <h3 className="font-semibold mb-2">Your Personalized Plan:</h3>
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap rounded-md border bg-muted/50 p-4">
            {state.workoutRecommendations}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>(sampleWorkouts);

  const handleAddWorkout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newWorkout: Workout = {
      id: `w${workouts.length + 1}`,
      type: formData.get('type') as string,
      duration: Number(formData.get('duration')),
      intensity: formData.get('intensity') as 'Low' | 'Medium' | 'High',
      date: new Date().toISOString(),
      notes: formData.get('notes') as string,
    };
    setWorkouts([newWorkout, ...workouts]);
    e.currentTarget.reset();
  };

  return (
    <>
      <PageHeader title="Workouts" description="Log your activities and get AI-powered suggestions." />
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Log New Workout</CardTitle>
            </CardHeader>
            <form onSubmit={handleAddWorkout}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Workout Type</Label>
                  <Input id="type" name="type" placeholder="e.g., Running" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input id="duration" name="duration" type="number" placeholder="30" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="intensity">Intensity</Label>
                    <Select name="intensity" defaultValue="Medium">
                      <SelectTrigger>
                        <SelectValue placeholder="Select intensity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea id="notes" name="notes" placeholder="Any details about your session..." />
                </div>
                <Button type="submit" className="w-full">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Workout
                </Button>
              </CardContent>
            </form>
          </Card>
          <WorkoutRecommendation />
        </div>
        <div className="md:col-span-7 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Workout History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Intensity</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workouts.map((workout) => (
                    <TableRow key={workout.id}>
                      <TableCell className="font-medium flex items-center gap-2"><Dumbbell className="h-4 w-4 text-muted-foreground"/>{workout.type}</TableCell>
                      <TableCell>{workout.duration} min</TableCell>
                      <TableCell>{workout.intensity}</TableCell>
                      <TableCell>{format(new Date(workout.date), 'MMM d, yyyy')}</TableCell>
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
