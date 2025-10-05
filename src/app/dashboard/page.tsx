'use client';
import { Award, Dumbbell, Flame, Salad, Target, Bed } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { WorkoutChart } from "@/components/dashboard/workout-chart";
import { CalorieChart } from "@/components/dashboard/calorie-chart";
import { SleepChart } from "@/components/dashboard/sleep-chart";
import { format, isToday } from "date-fns";
import { Separator } from "@/components/ui/separator";
import type { Achievement, Meal, Workout, Goal, UserProfile, Sleep } from "@/lib/types";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, doc, DocumentReference } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

const StatCard = ({ title, value, icon: Icon, isLoading }: { title: string, value: string | number, icon: React.ElementType, isLoading?: boolean }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{value}</div>}
    </CardContent>
  </Card>
);

const iconMap: { [key: string]: React.ElementType } = {
  Award: Award,
  Flame: Flame,
  Salad: Salad,
  Trophy: require('lucide-react')['Trophy'],
};

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) as DocumentReference<UserProfile> : null, [firestore, user]);
  const workoutsRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'workouts') : null, [firestore, user]);
  const mealsRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'meals') : null, [firestore, user]);
  const goalsRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'goals') : null, [firestore, user]);
  const achievementsRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'achievements') : null, [firestore, user]);
  const sleepRef = useMemoFirebase(() => user ? collection(firestore, 'users', user.uid, 'sleep') : null, [firestore, user]);

  const { data: userProfile, isLoading: profileLoading } = useDoc<UserProfile>(userProfileRef);
  const { data: workouts, isLoading: workoutsLoading } = useCollection<Workout>(workoutsRef);
  const { data: meals, isLoading: mealsLoading } = useCollection<Meal>(mealsRef);
  const { data: goals, isLoading: goalsLoading } = useCollection<Goal>(goalsRef);
  const { data: achievements, isLoading: achievementsLoading } = useCollection<Achievement>(achievementsRef);
  const { data: sleep, isLoading: sleepLoading } = useCollection<Sleep>(sleepRef);


  const todayCalories = meals
    ?.filter(meal => isToday(new Date(meal.date)))
    .reduce((sum, meal) => sum + meal.calories, 0) ?? 0;

  const avgSleep = sleep?.length ? (sleep.reduce((sum, s) => sum + s.duration, 0) / sleep.length).toFixed(1) : 0;

  return (
    <>
      <PageHeader title={profileLoading ? 'Welcome!' : `Welcome, ${userProfile?.firstName}!`} description="Here's a summary of your fitness journey." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard title="Workouts This Week" value={workouts?.length ?? 0} icon={Dumbbell} isLoading={workoutsLoading} />
        <StatCard title="Calories Today" value={todayCalories} icon={Salad} isLoading={mealsLoading} />
        <StatCard title="Avg. Sleep" value={`${avgSleep}h`} icon={Bed} isLoading={sleepLoading} />
        <StatCard title="Achievements" value={achievements?.length ?? 0} icon={Flame} isLoading={achievementsLoading}/>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4 space-y-6">
          <WorkoutChart workouts={workouts ?? []} isLoading={workoutsLoading} />
          <CalorieChart meals={meals ?? []} goal={userProfile?.calorieGoal ?? 2000} isLoading={mealsLoading || profileLoading} />
          <SleepChart sleep={sleep ?? []} isLoading={sleepLoading} />
        </div>
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {goalsLoading && Array.from({length: 2}).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
              {goals?.map((goal, index) => (
                <div key={goal.id}>
                  <div className="mb-2">
                    <div className="flex justify-between">
                      <p className="font-medium">{goal.name}</p>
                      <p className="text-sm text-muted-foreground">{Math.round((goal.currentValue / goal.targetValue) * 100)}%</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Target: {goal.targetValue} {goal.name}</p>
                  </div>
                  <Progress value={(goal.currentValue / goal.targetValue) * 100} />
                  {index < (goals?.length ?? 0) - 1 && <Separator className="mt-4"/>}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {achievementsLoading && Array.from({length: 3}).map((_, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  </li>
                ))}
                {achievements?.slice(0, 3).map((achievement: Achievement) => {
                  const Icon = iconMap[achievement.name] || Award;
                  return (
                    <li key={achievement.id} className="flex items-center gap-4">
                      <div className="bg-accent/20 text-accent p-3 rounded-full">
                         <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold">{achievement.name}</p>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
