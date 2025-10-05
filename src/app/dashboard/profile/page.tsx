import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { sampleAchievements, sampleUser } from "@/lib/data";
import { Flame, Star, Trophy, Award, Salad } from "lucide-react";

const iconMap: { [key: string]: React.ElementType } = {
  Flame,
  Star,
  Trophy,
  Award,
  Salad,
};

export default function ProfilePage() {
  const calculateBmi = (weight: number, height: number) => {
    if (height <= 0) return 0;
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = calculateBmi(sampleUser.weight, sampleUser.height);

  return (
    <>
      <PageHeader title="Profile" description="Manage your personal information and see your achievements." />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                <AvatarImage src={sampleUser.profilePictureUrl} alt={sampleUser.name} />
                <AvatarFallback>{sampleUser.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <CardTitle>{sampleUser.name}</CardTitle>
              <CardDescription>{sampleUser.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <Separator />
              <div className="grid grid-cols-3 gap-4 text-center py-4">
                <div>
                  <p className="font-bold text-lg">{sampleUser.height} cm</p>
                  <p className="text-sm text-muted-foreground">Height</p>
                </div>
                <div>
                  <p className="font-bold text-lg">{sampleUser.weight} kg</p>
                  <p className="text-sm text-muted-foreground">Weight</p>
                </div>
                <div>
                  <p className="font-bold text-lg">{bmi}</p>
                  <p className="text-sm text-muted-foreground">BMI</p>
                </div>
              </div>
              <Separator />
            </CardContent>
            <div className="p-6 pt-0">
               <Button className="w-full">Edit Profile</Button>
            </div>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>All the badges you've earned on your journey.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {sampleAchievements.map((achievement) => {
                const Icon = iconMap[achievement.icon] || Award;
                return (
                  <div key={achievement.id} className="flex flex-col items-center text-center gap-2 p-4 border rounded-lg bg-background hover:bg-accent/10 transition-colors">
                    <div className="p-4 bg-accent/20 text-accent rounded-full">
                      <Icon className="h-8 w-8" />
                    </div>
                    <p className="font-semibold text-sm">{achievement.title}</p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
