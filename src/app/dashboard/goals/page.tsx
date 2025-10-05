'use client';
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import type { Goal } from "@/lib/types";
import { collection } from "firebase/firestore";
import { differenceInDays, format } from "date-fns";
import { Calendar as CalendarIcon, PlusCircle, Target } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";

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

function AddGoalDialog({ goalsQuery }: { goalsQuery: ReturnType<typeof useMemoFirebase> }) {
  const [open, setOpen] = React.useState(false);
  const [endDate, setEndDate] = React.useState<Date | undefined>();

  const handleAddGoal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!goalsQuery || !endDate) return;

    const formData = new FormData(e.currentTarget);
    const newGoal: Omit<Goal, 'id'> = {
      name: formData.get('name') as string,
      targetValue: Number(formData.get('targetValue')),
      currentValue: 0,
      description: `Target: ${formData.get('targetValue')} ${formData.get('name') as string}`,
      startDate: new Date().toISOString(),
      endDate: endDate.toISOString(),
    };
    addDocumentNonBlocking(goalsQuery, newGoal);
    setOpen(false);
    setEndDate(undefined);
    e.currentTarget.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Goal
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Goal</DialogTitle>
          <DialogDescription>
            What do you want to achieve? Set a new goal to track your progress.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleAddGoal}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Goal
              </Label>
              <Input id="name" name="name" placeholder="e.g., Running" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="targetValue" className="text-right">
                Target
              </Label>
              <Input id="targetValue" name="targetValue" type="number" placeholder="e.g., 10 (in km, kg, or reps)" className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="endDate" className="text-right">
                Deadline
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "col-span-3 justify-start text-left font-normal",
                      !endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={!endDate}>Save Goal</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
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
        <AddGoalDialog goalsQuery={goalsQuery} />
      </PageHeader>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => <GoalSkeleton key={i} />)}
        {goals?.map((goal) => {
          const progress = Math.min((goal.currentValue / goal.targetValue) * 100, 100);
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
                    <p className="text-2xl font-bold">{goal.currentValue}/{goal.targetValue}</p>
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
