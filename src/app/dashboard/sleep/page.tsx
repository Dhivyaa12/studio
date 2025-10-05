'use client';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import type { Sleep } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { format } from 'date-fns';
import { Bed, PlusCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SleepPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const sleepQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/sleep`);
  }, [firestore, user]);

  const { data: sleep, isLoading } = useCollection<Sleep>(sleepQuery);

  const handleAddSleep = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!sleepQuery) return;

    const formData = new FormData(e.currentTarget);
    const newSleep: Omit<Sleep, 'id'> = {
      duration: Number(formData.get('duration')),
      quality: formData.get('quality') as 'Poor' | 'Fair' | 'Good' | 'Excellent',
      date: new Date().toISOString(),
    };
    addDocumentNonBlocking(sleepQuery, newSleep);
    e.currentTarget.reset();
  };

  return (
    <>
      <PageHeader title="Sleep" description="Track your sleep patterns and quality." />
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Log Sleep</CardTitle>
            </CardHeader>
            <form onSubmit={handleAddSleep}>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (hours)</Label>
                    <Input id="duration" name="duration" type="number" step="0.5" placeholder="8" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quality">Quality</Label>
                    <Select name="quality" defaultValue="Good">
                      <SelectTrigger>
                        <SelectValue placeholder="Select quality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Excellent">Excellent</SelectItem>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Sleep Log
                </Button>
              </CardContent>
            </form>
          </Card>
        </div>
        <div className="md:col-span-7 lg:col-span-8">
          <Card>
            <CardHeader>
              <CardTitle>Sleep History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Quality</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading &&
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      </TableRow>
                    ))}
                  {sleep?.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <Bed className="h-4 w-4 text-muted-foreground" />
                        {format(new Date(s.date), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>{s.duration} hours</TableCell>
                      <TableCell>{s.quality}</TableCell>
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
