import { nanoid } from "nanoid";
import type {
  ClosedBusinessInput,
  Connection,
  ConnectionRequest,
  ConnectionStatus,
  LearningCreditInput,
  Member,
  OneToOneInput,
  ReferralSlip,
  ReferralSlipInput,
  ReferralStatus,
  Slip,
  Testimonial,
  VisitorInvite,
  VisitorInviteInput,
} from "@/types";

import { alliances } from "./alliances";
import { categories } from "./categories";
import { cities, countries, franchises, states } from "./geography";
import { connectionRequests, connections } from "./connections";
import { defaultCurrentUserId } from "./currentUser";
import { events } from "./events";
import { groupPosts, groups } from "./groups";
import { meetings } from "./meetings";
import { members } from "./members";
import { notifications } from "./notifications";
import { slips } from "./slips";
import { testimonials } from "./testimonials";
import { tips } from "./tips";

/**
 * The mutable in-memory store, seeded from the fixtures. This is the ONLY place
 * (alongside services) that touches raw fixtures. Mutating it makes the demo
 * feel real — a created slip immediately shows in the feed + dashboard after
 * React Query invalidates. State resets on full reload (the persisted session
 * id aside), which is fine for a demo.
 *
 * Architecture §4.6.
 */
class MockDB {
  // Reference data (read-only in the demo)
  readonly countries = [...countries];
  readonly states = [...states];
  readonly cities = [...cities];
  readonly categories = [...categories];
  readonly franchises = [...franchises];
  readonly alliances = [...alliances];
  readonly members = [...members];
  readonly meetings = [...meetings];
  readonly events = [...events];
  readonly groups = [...groups];
  readonly groupPosts = [...groupPosts];
  readonly tips = [...tips];

  // Mutable collections
  slips: Slip[] = [...slips];
  testimonials: Testimonial[] = [...testimonials];
  connections: Connection[] = [...connections];
  connectionRequests: ConnectionRequest[] = [...connectionRequests];
  notifications = [...notifications];
  visitorInvites: VisitorInvite[] = [];

  /** The signed-in member id. Mirrors the Zustand store. */
  currentUserId: string | null = defaultCurrentUserId;

  // ── Slip mutations ──────────────────────────────────────────────
  createReferral(input: ReferralSlipInput): ReferralSlip {
    const slip: ReferralSlip = {
      id: nanoid(8),
      type: "referral",
      fromMemberId: this.requireUser(),
      createdAt: new Date().toISOString(),
      referralStatus: input.referralStatus ?? "told_them_you_would_call",
      ...input,
    };
    this.slips.unshift(slip);
    return slip;
  }

  createClosedBusiness(input: ClosedBusinessInput): Slip {
    const slip: Slip = {
      id: nanoid(8),
      type: "closed_business",
      fromMemberId: this.requireUser(),
      createdAt: new Date().toISOString(),
      ...input,
    };
    this.slips.unshift(slip);
    return slip;
  }

  createLearningCredit(input: LearningCreditInput): Slip {
    const slip: Slip = {
      id: nanoid(8),
      type: "learning_credit",
      fromMemberId: this.requireUser(),
      createdAt: new Date().toISOString(),
      totalCredits: input.creditsPerCourse * input.quantity,
      ...input,
    };
    this.slips.unshift(slip);
    return slip;
  }

  createOneToOne(input: OneToOneInput): Slip {
    const me = this.requireUser();
    const slip: Slip = {
      id: nanoid(8),
      type: "one_to_one",
      fromMemberId: me,
      initiatedByMemberId: me,
      createdAt: new Date().toISOString(),
      ...input,
    };
    this.slips.unshift(slip);
    return slip;
  }

  updateReferralStatus(
    id: string,
    status: ReferralStatus,
    comment?: string,
  ): Slip {
    const i = this.slips.findIndex((s) => s.id === id);
    if (i === -1) throw new Error(`Slip ${id} not found`);
    const slip = this.slips[i];
    if (slip.type !== "referral") throw new Error("Not a referral slip");
    this.slips[i] = { ...slip, referralStatus: status, statusComment: comment };
    return this.slips[i];
  }

  // ── Community mutations ─────────────────────────────────────────
  createTestimonial(toMemberId: string, body: string): Testimonial {
    const t: Testimonial = {
      id: nanoid(8),
      fromMemberId: this.requireUser(),
      toMemberId,
      body,
      createdAt: new Date().toISOString(),
      displayOnProfile: true,
    };
    this.testimonials.unshift(t);
    return t;
  }

  setTestimonialDisplay(id: string, displayOnProfile: boolean): Testimonial {
    const i = this.testimonials.findIndex((t) => t.id === id);
    if (i === -1) throw new Error(`Testimonial ${id} not found`);
    this.testimonials[i] = { ...this.testimonials[i], displayOnProfile };
    return this.testimonials[i];
  }

  deleteTestimonial(id: string): void {
    this.testimonials = this.testimonials.filter((t) => t.id !== id);
  }

  resolveConnectionRequest(
    id: string,
    status: Exclude<ConnectionStatus, "pending">,
  ): ConnectionRequest {
    const i = this.connectionRequests.findIndex((r) => r.id === id);
    if (i === -1) throw new Error(`Request ${id} not found`);
    this.connectionRequests[i] = { ...this.connectionRequests[i], status };
    if (status === "accepted") {
      const req = this.connectionRequests[i];
      this.connections.unshift({
        id: nanoid(8),
        memberId: req.toMemberId,
        connectedMemberId: req.fromMemberId,
        status: "accepted",
        createdAt: new Date().toISOString(),
      });
    }
    return this.connectionRequests[i];
  }

  // ── Visitor mutations ───────────────────────────────────────────
  createInvite(input: VisitorInviteInput): VisitorInvite {
    const invite: VisitorInvite = {
      id: nanoid(8),
      token: nanoid(10).toLowerCase(),
      status: "invited",
      invitedByMemberId: this.requireUser(),
      createdAt: new Date().toISOString(),
      ...input,
    };
    this.visitorInvites.unshift(invite);
    return invite;
  }

  // ── Profile (self) ──────────────────────────────────────────────
  updateCurrentUser(patch: Partial<Member>): Member {
    const me = this.members.find((m) => m.id === this.requireUser());
    if (!me) throw new Error("No signed-in user");
    Object.assign(me, patch);
    return me;
  }

  // ── Notifications ───────────────────────────────────────────────
  markAllNotificationsRead(): void {
    this.notifications = this.notifications.map((n) => ({ ...n, read: true }));
  }

  private requireUser(): string {
    if (!this.currentUserId) throw new Error("No signed-in user");
    return this.currentUserId;
  }
}

export const db = new MockDB();
