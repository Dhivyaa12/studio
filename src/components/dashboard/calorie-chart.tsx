"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, ReferenceLine } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { format, subDays } from "date-fns"
import type { Meal } from "@/lib/types"
import { Skeleton } from "../ui/skeleton"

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
            <span className="text-[0.70rem] uppercase text-muted-foreground">Calories</span>
            <span className="font-bold">{`${payload[0].value} kcal`}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};


export function CalorieChart({ meals, goal, isLoading }: { meals: Meal[], goal: number, isLoading?: boolean }) {
  const data = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayMeals = meals.filter(m => format(new Date(m.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd'));
    const totalCalories = dayMeals.reduce((acc, m) => acc + m.calories, 0);
    return {
      date: format(date, 'EEE'),
      calories: totalCalories,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calorie Intake</CardTitle>
        <CardDescription>Your calorie consumption over the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        {isLoading ? <div className="w-full h-[250px] flex items-center justify-center"><Skeleton className="w-[95%] h-[230px]" /></div> : (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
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
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'hsl(var(--accent))', strokeWidth: 2, strokeDasharray: '3 3' }} />
            <ReferenceLine y={goal} label={{ value: "Goal", position: 'insideTopLeft', fill: 'hsl(var(--accent-foreground))', fontSize: 10 }} stroke="hsl(var(--accent))" strokeDasharray="3 3" />
            <Line type="monotone" dataKey="calories" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} />
          </LineChart>
        </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}