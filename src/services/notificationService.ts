import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type { Notification, Tip } from "@/types";

export const notificationService = {
  async list(): Promise<Notification[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.notifications].sort(
        (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
      );
    }
    return http.get("/notifications");
  },

  async markAllRead(): Promise<void> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      db.markAllNotificationsRead();
      return;
    }
    await http.post("/notifications/read-all", {});
  },

  async tips(): Promise<Tip[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.tips].sort((a, b) => +new Date(b.date) - +new Date(a.date));
    }
    return http.get("/tips");
  },
};
