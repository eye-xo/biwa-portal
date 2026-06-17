import type { Notification } from "@/types";

export const notifications: Notification[] = [
  {
    id: "ntf-1",
    type: "referral_received",
    actorMemberId: "mem-Jashan",
    message: "Jashan Sethi sent you a referral — Pooja Mehta.",
    createdAt: "2026-06-15T13:45:00Z",
    read: false,
  },
  {
    id: "ntf-2",
    type: "closed_business_received",
    actorMemberId: "mem-neeraj",
    message: "Neeraj Bansal thanked you for ₹1,20,000 of closed business.",
    createdAt: "2026-06-12T10:20:00Z",
    read: false,
  },
  {
    id: "ntf-3",
    type: "one_to_one",
    actorMemberId: "mem-shakti",
    message: "You logged a One-to-One with Shakti Verma.",
    createdAt: "2026-06-16T08:00:00Z",
    read: true,
  },
  {
    id: "ntf-4",
    type: "connection_request",
    actorMemberId: "mem-devika",
    message: "Devika Rao wants to connect with you.",
    createdAt: "2026-06-14T09:00:00Z",
    read: false,
  },
  {
    id: "ntf-5",
    type: "meeting_reminder",
    message: "Your next Alchemist meeting is on Fri, 26 Jun at 7:30 AM.",
    createdAt: "2026-06-11T07:00:00Z",
    read: true,
  },
];
