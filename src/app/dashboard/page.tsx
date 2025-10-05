import { Award, Dumbbell, Flame, Salad, Target } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { sampleAchievements, sampleGoals, sampleMeals, sampleUser, sampleWorkouts } from "@/lib/data";
import { WorkoutChart } from "@/components/dashboard/workout-chart";
import { CalorieChart } from "@/components/dashboard/calorie-chart";
import { format, isToday } from "date-fns";
import { Separator } from "@/components/ui/separator";
import type { Achievement } from "@/lib/types";

const StatCard = ({ title, value, icon: Icon }: { title: string, value: string | number, icon: React.ElementType }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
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
  const todayCalories = sampleMeals
    .filter(meal => isToday(new Date(meal.date)))
    .reduce((sum, meal) => sum + meal.calories, 0);

  return (
    <>
      <PageHeader title={`Welcome, ${sampleUser.name}!`} description="Here's a summary of your fitness journey." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <StatCard title="Workouts This Week" value={sampleWorkouts.length} icon={Dumbbell} />
        <StatCard title="Calories Today" value={todayCalories} icon={Salad} />
        <StatCard title="Active Goals" value={sampleGoals.length} icon={Target} />
        <StatCard title="Achievements" value={sampleAchievements.length} icon={Flame} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4 space-y-6">
          <WorkoutChart workouts={sampleWorkouts} />
          <CalorieChart meals={sampleMeals} goal={sampleUser.calorieGoal} />
        </div>
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleGoals.map((goal, index) => (
                <div key={goal.id}>
                  <div className="mb-2">
                    <div className="flex justify-between">
                      <p className="font-medium">{goal.title}</p>
                      <p className="text-sm text-muted-foreground">{Math.round((goal.current / goal.target) * 100)}%</p>
                    </div>
                    <p className="text-sm text-muted-foreground">Target: {goal.target} {goal.unit}</p>
                  </div>
                  <Progress value={(goal.current / goal.target) * 100} />
                  {index < sampleGoals.length - 1 && <Separator className="mt-4"/>}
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
                {sampleAchievements.slice(0, 3).map((achievement: Achievement) => {
                  const Icon = iconMap[achievement.icon] || Award;
                  return (
                    <li key={achievement.id} className="flex items-center gap-4">
                      <div className="bg-accent/20 text-accent p-3 rounded-full">
                         <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold">{achievement.title}</p>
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
