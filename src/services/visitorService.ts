import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type { VisitorInvite, VisitorInviteInput } from "@/types";

export const visitorService = {
  async createInvite(input: VisitorInviteInput): Promise<VisitorInvite> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createInvite(input);
    }
    return http.post("/visitors/invite", input);
  },

  async listMine(): Promise<VisitorInvite[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      return db.visitorInvites.filter((v) => v.invitedByMemberId === me);
    }
    return http.get("/visitors/mine");
  },
};
