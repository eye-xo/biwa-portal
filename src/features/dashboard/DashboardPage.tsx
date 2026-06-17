import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { MemberHeader } from "./MemberHeader";
import { NextMeetingCard } from "./NextMeetingCard";
import { StatsPanel } from "./StatsPanel";
import { WeeklySlips } from "./WeeklySlips";

export function DashboardPage() {
  const { data, isLoading } = useDashboard();

  if (isLoading || !data) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <MemberHeader member={data.member} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <Eyebrow>This Week</Eyebrow>
            <Link
              to="/slips"
              className="inline-flex items-center gap-1 text-small font-semibold text-gold-2 hover:text-gold"
            >
              View all slips <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <WeeklySlips totals={data.weeklySlipTotals} />
        </section>
        <NextMeetingCard meeting={data.nextMeeting} />
      </div>

      <StatsPanel stats={data.stats} />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-32 w-full" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-48" />
      </div>
      <Card className="p-card-sm">
        <Skeleton className="h-40 w-full" />
      </Card>
    </div>
  );
}
