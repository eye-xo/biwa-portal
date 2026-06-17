import type { Connection, ConnectionRequest } from "@/types";

/** Accepted connections for the demo user (mem-ujjwal). */
export const connections: Connection[] = [
  {
    id: "con-1",
    memberId: "mem-ujjwal",
    connectedMemberId: "mem-Jashan",
    status: "accepted",
    createdAt: "2025-10-01T10:00:00Z",
  },
  {
    id: "con-2",
    memberId: "mem-ujjwal",
    connectedMemberId: "mem-aarzoo",
    status: "accepted",
    createdAt: "2025-10-05T10:00:00Z",
  },
  {
    id: "con-3",
    memberId: "mem-ujjwal",
    connectedMemberId: "mem-neeraj",
    status: "accepted",
    createdAt: "2025-11-02T10:00:00Z",
  },
  {
    id: "con-4",
    memberId: "mem-ujjwal",
    connectedMemberId: "mem-rhea",
    status: "accepted",
    createdAt: "2026-01-12T10:00:00Z",
  },
];

/** Pending inbound requests the demo user can Accept / Ignore / Reject. */
export const connectionRequests: ConnectionRequest[] = [
  {
    id: "req-1",
    fromMemberId: "mem-devika",
    toMemberId: "mem-ujjwal",
    message: "Loved your talk on AI tooling — would value connecting.",
    status: "pending",
    createdAt: "2026-06-14T09:00:00Z",
  },
  {
    id: "req-2",
    fromMemberId: "mem-arjun",
    toMemberId: "mem-ujjwal",
    message: "Looking for a digital partner for our D2C clients. Let's connect.",
    status: "pending",
    createdAt: "2026-06-12T09:00:00Z",
  },
  {
    id: "req-3",
    fromMemberId: "mem-vivek",
    toMemberId: "mem-ujjwal",
    status: "pending",
    createdAt: "2026-06-09T09:00:00Z",
  },
];
