import { Dumbbell } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn("flex items-center gap-2 group", className)} prefetch={false}>
      <Dumbbell className="h-6 w-6 text-primary group-hover:animate-pulse" />
      <span className="text-xl font-bold text-foreground font-headline">FitTrack Pro</span>
    </Link>
  );
}
