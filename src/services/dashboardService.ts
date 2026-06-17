import { subDays, subMonths } from "date-fns";
import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type { DashboardData, Meeting, Slip, StatBlock, StatPeriod } from "@/types";

/** Per-period seed baselines so Lifetime > 12m > 6m read as substantial.
 *  Live-created slips are counted on top, so creating a slip bumps the totals. */
const BASELINES: Record<StatPeriod, StatBlock> = {
  "6m": {
    oneToOnes: 11,
    referralsGiven: 16,
    referralsReceived: 13,
    closedBusinessGivenCount: 8,
    revenueReceived: 460000,
    visitors: 4,
    learningCredits: 14,
  },
  "12m": {
    oneToOnes: 23,
    referralsGiven: 34,
    referralsReceived: 29,
    closedBusinessGivenCount: 18,
    revenueReceived: 1120000,
    visitors: 9,
    learningCredits: 31,
  },
  lifetime: {
    oneToOnes: 41,
    referralsGiven: 62,
    referralsReceived: 53,
    closedBusinessGivenCount: 33,
    revenueReceived: 2480000,
    visitors: 17,
    learningCredits: 58,
  },
};

const EMPTY: StatBlock = {
  oneToOnes: 0,
  referralsGiven: 0,
  referralsReceived: 0,
  closedBusinessGivenCount: 0,
  revenueReceived: 0,
  visitors: 0,
  learningCredits: 0,
};

function add(a: StatBlock, b: StatBlock): StatBlock {
  return {
    oneToOnes: a.oneToOnes + b.oneToOnes,
    referralsGiven: a.referralsGiven + b.referralsGiven,
    referralsReceived: a.referralsReceived + b.referralsReceived,
    closedBusinessGivenCount:
      a.closedBusinessGivenCount + b.closedBusinessGivenCount,
    revenueReceived: a.revenueReceived + b.revenueReceived,
    visitors: a.visitors + b.visitors,
    learningCredits: a.learningCredits + b.learningCredits,
  };
}

/** Count slips involving `me` since `since` into a StatBlock. */
function computeFromSlips(me: string, since: Date | null): StatBlock {
  const block = { ...EMPTY };
  for (const s of db.slips as Slip[]) {
    if (since && new Date(s.createdAt) < since) continue;
    switch (s.type) {
      case "one_to_one":
        if (s.fromMemberId === me || s.withMemberId === me) block.oneToOnes++;
        break;
      case "referral":
        if (s.fromMemberId === me) block.referralsGiven++;
        if (s.toMemberId === me) block.referralsReceived++;
        break;
      case "closed_business":
        if (s.fromMemberId === me) block.closedBusinessGivenCount++;
        if (s.toMemberId === me) block.revenueReceived += s.amount;
        break;
      case "learning_credit":
        if (s.fromMemberId === me) block.learningCredits += s.totalCredits;
        break;
    }
  }
  // Visitors aren't slips — count invites this user sent in-window.
  for (const inv of db.visitorInvites) {
    if (inv.invitedByMemberId !== me) continue;
    if (since && new Date(inv.createdAt) < since) continue;
    block.visitors++;
  }
  return block;
}

function periodSince(period: StatPeriod): Date | null {
  const now = new Date();
  if (period === "6m") return subMonths(now, 6);
  if (period === "12m") return subMonths(now, 12);
  return null; // lifetime
}

function nextMeetingFor(allianceId: string): Meeting | null {
  const now = Date.now();
  const upcoming = db.meetings
    .filter((m) => m.allianceId === allianceId && +new Date(m.date) >= now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));
  return upcoming[0] ?? db.meetings.find((m) => m.allianceId === allianceId) ?? null;
}

export const dashboardService = {
  async get(): Promise<DashboardData | null> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      const member = db.members.find((m) => m.id === me);
      if (!member) return null;

      const weekSince = subDays(new Date(), 7);
      const myRecent = db.slips.filter(
        (s) => s.fromMemberId === member.id && new Date(s.createdAt) >= weekSince,
      );

      const stats = {
        "6m": add(BASELINES["6m"], computeFromSlips(member.id, periodSince("6m"))),
        "12m": add(BASELINES["12m"], computeFromSlips(member.id, periodSince("12m"))),
        lifetime: add(
          BASELINES.lifetime,
          computeFromSlips(member.id, periodSince("lifetime")),
        ),
      } satisfies DashboardData["stats"];

      return {
        member,
        nextMeeting: nextMeetingFor(member.allianceId),
        weeklySlipTotals: {
          closedBusiness: myRecent.filter((s) => s.type === "closed_business").length,
          referrals: myRecent.filter((s) => s.type === "referral").length,
          learningCredits: myRecent.filter((s) => s.type === "learning_credit").length,
          oneToOnes: myRecent.filter((s) => s.type === "one_to_one").length,
        },
        stats,
      };
    }
    return http.get("/dashboard");
  },
};
