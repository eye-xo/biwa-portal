import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type {
  Connection,
  ConnectionRequest,
  ConnectionStatus,
  Event,
  Group,
  GroupPost,
  Testimonial,
} from "@/types";

export const communityService = {
  // ── Groups ──
  async listGroups(): Promise<Group[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.groups];
    }
    return http.get("/groups");
  },

  async getGroup(id: string): Promise<Group | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.groups.find((g) => g.id === id);
    }
    return http.get(`/groups/${id}`);
  },

  async listGroupPosts(groupId: string): Promise<GroupPost[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.groupPosts
        .filter((p) => p.groupId === groupId)
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    }
    return http.get(`/groups/${groupId}/posts`);
  },

  // ── Events ──
  async listEvents(): Promise<Event[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.events].sort(
        (a, b) => +new Date(a.startAt) - +new Date(b.startAt),
      );
    }
    return http.get("/events");
  },

  async getEvent(id: string): Promise<Event | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.events.find((e) => e.id === id);
    }
    return http.get(`/events/${id}`);
  },

  // ── Connections ──
  async listConnections(): Promise<Connection[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      return db.connections.filter(
        (c) => c.memberId === me && c.status === "accepted",
      );
    }
    return http.get("/connections");
  },

  async listConnectionRequests(): Promise<ConnectionRequest[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      return db.connectionRequests.filter(
        (r) => r.toMemberId === me && r.status === "pending",
      );
    }
    return http.get("/connections/requests");
  },

  async resolveRequest(
    id: string,
    status: Exclude<ConnectionStatus, "pending">,
  ): Promise<ConnectionRequest> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.resolveConnectionRequest(id, status);
    }
    return http.patch(`/connections/requests/${id}`, { status });
  },

  // ── Testimonials ──
  async listForMember(memberId: string): Promise<Testimonial[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.testimonials.filter(
        (t) => t.toMemberId === memberId && t.displayOnProfile,
      );
    }
    return http.get(`/members/${memberId}/testimonials`);
  },

  async listGiven(): Promise<Testimonial[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      return db.testimonials.filter((t) => t.fromMemberId === me);
    }
    return http.get("/testimonials/given");
  },

  async listReceived(): Promise<Testimonial[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      const me = db.currentUserId;
      return db.testimonials.filter((t) => t.toMemberId === me);
    }
    return http.get("/testimonials/received");
  },

  async createTestimonial(
    toMemberId: string,
    body: string,
  ): Promise<Testimonial> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.createTestimonial(toMemberId, body);
    }
    return http.post("/testimonials", { toMemberId, body });
  },

  async setTestimonialDisplay(
    id: string,
    displayOnProfile: boolean,
  ): Promise<Testimonial> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.setTestimonialDisplay(id, displayOnProfile);
    }
    return http.patch(`/testimonials/${id}`, { displayOnProfile });
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (API_MODE === "mock") {
      await mockDelay();
      db.deleteTestimonial(id);
      return;
    }
    await http.del(`/testimonials/${id}`);
  },
};
