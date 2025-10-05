import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { sampleGoals } from "@/lib/data";
import { differenceInDays } from "date-fns";
import { PlusCircle, Target } from "lucide-react";

export default function GoalsPage() {
  return (
    <>
      <PageHeader title="Fitness Goals" description="Set targets and track your progress towards them.">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Goal
        </Button>
      </PageHeader>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {sampleGoals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;
          const daysLeft = differenceInDays(new Date(goal.deadline), new Date());
          return (
            <Card key={goal.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    {goal.title}
                  </CardTitle>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{goal.current}/{goal.target}
                      <span className="text-sm font-normal text-muted-foreground ml-1">{goal.unit}</span>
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
