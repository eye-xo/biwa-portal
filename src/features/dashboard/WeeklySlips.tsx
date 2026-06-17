import { useNavigate } from "react-router-dom";
import { ArrowLeftRight, GraduationCap, HandCoins, Send } from "lucide-react";
import type { DashboardData } from "@/types";
import { StatTile } from "@/components/shared/StatTile";

/** This week's slip counts, each with a quick-add (+) to the matching form. */
export function WeeklySlips({
  totals,
}: {
  totals: DashboardData["weeklySlipTotals"];
}) {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile
        label="Closed Business"
        value={totals.closedBusiness}
        icon={HandCoins}
        onAdd={() => navigate("/slips/new/closed-business")}
      />
      <StatTile
        label="Referrals"
        value={totals.referrals}
        icon={Send}
        onAdd={() => navigate("/slips/new/referral")}
      />
      <StatTile
        label="Learning Credits"
        value={totals.learningCredits}
        icon={GraduationCap}
        onAdd={() => navigate("/slips/new/learning-credit")}
      />
      <StatTile
        label="One-to-Ones"
        value={totals.oneToOnes}
        icon={ArrowLeftRight}
        onAdd={() => navigate("/slips/new/one-to-one")}
      />
    </div>
  );
}
