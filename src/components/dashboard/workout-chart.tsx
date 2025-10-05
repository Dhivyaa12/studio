"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format, subDays } from "date-fns"
import type { Workout } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">Date</span>
            <span className="font-bold text-muted-foreground">{label}</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-[0.70rem] uppercase text-muted-foreground">Duration</span>
            <span className="font-bold">{`${payload[0].value} min`}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};


export function WorkoutChart({ workouts, isLoading }: { workouts: Workout[], isLoading?: boolean }) {
  const data = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayWorkouts = workouts.filter(w => format(new Date(w.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd'));
    const totalDuration = dayWorkouts.reduce((acc, w) => acc + w.duration, 0);
    return {
      date: format(date, 'EEE'),
      duration: totalDuration,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workout Duration</CardTitle>
        <CardDescription>Total workout time over the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {isLoading ? <div className="w-full h-[250px] flex items-center justify-center"><Skeleton className="w-[95%] h-[230px]" /></div> : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}m`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent) / 0.2)' }} />
              <Bar dataKey="duration" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
