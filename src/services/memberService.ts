import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type { Member } from "@/types";

export const memberService = {
  async list(): Promise<Member[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.members];
    }
    return http.get("/members");
  },

  /** Roster = members of a given Alliance. */
  async listByAlliance(allianceId: string): Promise<Member[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.members.filter((m) => m.allianceId === allianceId);
    }
    return http.get(`/alliances/${allianceId}/members`);
  },

  async search(query: string): Promise<Member[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const q = query.trim().toLowerCase();
      if (!q) return [...db.members];
      return db.members.filter((m) =>
        [m.name, m.classification, m.specialty, m.company]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    }
    return http.get(`/members/search?q=${encodeURIComponent(query)}`);
  },

  async getBySlug(slug: string): Promise<Member | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.members.find((m) => m.slug === slug);
    }
    return http.get(`/members/${slug}`);
  },

  async getById(id: string): Promise<Member | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.members.find((m) => m.id === id);
    }
    return http.get(`/members/by-id/${id}`);
  },

  async getCurrentUser(): Promise<Member | null> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      return db.members.find((m) => m.id === db.currentUserId) ?? null;
    }
    return http.get("/me");
  },

  async updateProfile(patch: Partial<Member>): Promise<Member> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.updateCurrentUser(patch);
    }
    return http.patch("/me", patch);
  },
};
