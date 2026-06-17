import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type {
  ClosedBusinessInput,
  LearningCreditInput,
  OneToOneInput,
  ReferralSlipInput,
  ReferralStatus,
  Slip,
} from "@/types";

/** Does this slip involve the given member as author or counterpart? */
function involves(slip: Slip, memberId: string): boolean {
  if (slip.fromMemberId === memberId) return true;
  if ("toMemberId" in slip && slip.toMemberId === memberId) return true;
  if ("withMemberId" in slip && slip.withMemberId === memberId) return true;
  return false;
}

export const slipService = {
  /** Feed for the signed-in member, by direction. */
  async listFeed(direction: "given" | "received"): Promise<Slip[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      if (!me) return [];
      return db.slips
        .filter((s) =>
          direction === "given"
            ? s.fromMemberId === me
            : involves(s, me) && s.fromMemberId !== me,
        )
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    }
    return http.get(`/slips?direction=${direction}`);
  },

  /** Slips visible on a member's public profile (recent activity). */
  async listForMember(memberId: string): Promise<Slip[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.slips
        .filter((s) => involves(s, memberId))
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        .slice(0, 8);
    }
    return http.get(`/members/${memberId}/slips`);
  },

  async getById(id: string): Promise<Slip | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.slips.find((s) => s.id === id);
    }
    return http.get(`/slips/${id}`);
  },

  async createReferral(input: ReferralSlipInput): Promise<Slip> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createReferral(input);
    }
    return http.post("/slips/referral", input);
  },

  async createClosedBusiness(input: ClosedBusinessInput): Promise<Slip> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createClosedBusiness(input);
    }
    return http.post("/slips/closed-business", input);
  },

  async createLearningCredit(input: LearningCreditInput): Promise<Slip> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createLearningCredit(input);
    }
    return http.post("/slips/learning-credit", input);
  },

  async createOneToOne(input: OneToOneInput): Promise<Slip> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createOneToOne(input);
    }
    return http.post("/slips/one-to-one", input);
  },

  async updateReferralStatus(
    id: string,
    status: ReferralStatus,
    comment?: string,
  ): Promise<Slip> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.updateReferralStatus(id, status, comment);
    }
    return http.patch(`/slips/${id}/status`, { status, comment });
  },
};
