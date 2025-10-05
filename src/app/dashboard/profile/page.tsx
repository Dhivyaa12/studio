'use client';
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from "@/firebase";
import { doc, DocumentReference, collection } from "firebase/firestore";
import type { UserProfile, Achievement } from "@/lib/types";
import { Flame, Star, Trophy, Award, Salad } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const iconMap: { [key: string]: React.ElementType } = {
  Flame,
  Star,
  Trophy,
  Award,
  Salad,
  'First Workout': Award,
  'Workout Streak': Flame,
  'Calorie Conscious': Salad,
  'Goal Setter': Trophy,
};

export default function ProfilePage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid) as DocumentReference<UserProfile>;
  }, [firestore, user]);
  
  const achievementsRef = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/achievements`);
  }, [firestore, user]);

  const { data: userProfile, isLoading: profileLoading } = useDoc<UserProfile>(userProfileRef);
  const { data: achievements, isLoading: achievementsLoading } = useCollection<Achievement>(achievementsRef);

  const calculateBmi = (weight: number | undefined, height: number | undefined) => {
    if (!weight || !height || height <= 0) return 0;
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };
  
  const bmi = calculateBmi(userProfile?.weight, userProfile?.height);
  
  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName) return '';
    if (!lastName) return firstName.charAt(0).toUpperCase();
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }

  return (
    <>
      <PageHeader title="Profile" description="Manage your personal information and see your achievements." />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
             {profileLoading ? (
              <CardHeader className="items-center text-center">
                  <Skeleton className="h-24 w-24 rounded-full mb-4" />
                  <Skeleton className="h-6 w-32 mb-2" />
                  <Skeleton className="h-4 w-40" />
              </CardHeader>
             ) : (
              <CardHeader className="items-center text-center">
                <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
                  <AvatarImage src={userProfile?.profilePictureUrl} alt={`${userProfile?.firstName} ${userProfile?.lastName}`} />
                  <AvatarFallback>{getInitials(userProfile?.firstName, userProfile?.lastName)}</AvatarFallback>
                </Avatar>
                <CardTitle>{userProfile?.firstName} {userProfile?.lastName}</CardTitle>
                <CardDescription>{userProfile?.email}</CardDescription>
              </CardHeader>
             )}
            <CardContent>
              <Separator />
               {profileLoading ? (
                <div className="grid grid-cols-3 gap-4 text-center py-4">
                  <div>
                    <Skeleton className="h-6 w-12 mx-auto mb-1" />
                    <Skeleton className="h-4 w-10 mx-auto" />
                  </div>
                  <div>
                    <Skeleton className="h-6 w-12 mx-auto mb-1" />
                    <Skeleton className="h-4 w-10 mx-auto" />
                  </div>
                  <div>
                    <Skeleton className="h-6 w-12 mx-auto mb-1" />
                    <Skeleton className="h-4 w-6 mx-auto" />
                  </div>
                </div>
               ) : (
                <div className="grid grid-cols-3 gap-4 text-center py-4">
                  <div>
                    <p className="font-bold text-lg">{userProfile?.height ?? '-'} cm</p>
                    <p className="text-sm text-muted-foreground">Height</p>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{userProfile?.weight ?? '-'} kg</p>
                    <p className="text-sm text-muted-foreground">Weight</p>
                  </div>
                  <div>
                    <p className="font-bold text-lg">{bmi}</p>
                    <p className="text-sm text-muted-foreground">BMI</p>
                  </div>
                </div>
               )}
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
              {achievementsLoading && Array.from({length: 4}).map((_, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-2 p-4 border rounded-lg">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <Skeleton className="h-4 w-20 mt-2" />
                  <Skeleton className="h-3 w-24" />
                </div>
              ))}
              {achievements?.map((achievement) => {
                const Icon = iconMap[achievement.name] || Award;
                return (
                  <div key={achievement.id} className="flex flex-col items-center text-center gap-2 p-4 border rounded-lg bg-background hover:bg-accent/10 transition-colors">
                    <div className="p-4 bg-accent/20 text-accent rounded-full">
                      <Icon className="h-8 w-8" />
                    </div>
                    <p className="font-semibold text-sm">{achievement.name}</p>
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