'use client';
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import type { Goal } from "@/lib/types";
import { collection } from "firebase/firestore";
import { differenceInDays } from "date-fns";
import { PlusCircle, Target } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

function GoalSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-2 w-full" />
      </CardContent>
      <CardFooter>
        <Skeleton className="h-4 w-1/4" />
      </CardFooter>
    </Card>
  )
}

export default function GoalsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const goalsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/goals`);
  }, [firestore, user]);

  const { data: goals, isLoading } = useCollection<Goal>(goalsQuery);

  return (
    <>
      <PageHeader title="Fitness Goals" description="Set targets and track your progress towards them.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Goal
        </Button>
      </PageHeader>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => <GoalSkeleton key={i} />)}
        {goals?.map((goal) => {
          const progress = (goal.currentValue / goal.targetValue) * 100;
          const daysLeft = differenceInDays(new Date(goal.endDate), new Date());
          return (
            <Card key={goal.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    {goal.name}
                  </CardTitle>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{goal.currentValue}/{goal.targetValue}
                      <span className="text-sm font-normal text-muted-foreground ml-1">{goal.name}</span>
                    </p>
                  </div>
                </div>
                <CardDescription>
                  {Math.round(progress)}% completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={progress} className="h-2" />
              </CardContent>
              <CardFooter>
                <p className="text-sm text-muted-foreground">
                  {daysLeft >= 0 ? `${daysLeft} days left` : 'Deadline passed'}
                </p>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </>
  );
}