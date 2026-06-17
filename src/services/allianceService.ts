import { API_MODE } from "@/lib/constants";
import { db } from "@/mocks/db";
import { http } from "./http";
import { mockDelay } from "./mockDelay";
import type { Alliance, City, Country, State } from "@/types";

export const allianceService = {
  async list(): Promise<Alliance[]> {
    if (API_MODE === "mock") {
      await mockDelay();
      return [...db.alliances];
    }
    return http.get("/alliances");
  },

  async getById(id: string): Promise<Alliance | undefined> {
    if (API_MODE === "mock") {
      await mockDelay();
      return db.alliances.find((a) => a.id === id);
    }
    return http.get(`/alliances/${id}`);
  },

  // ── Geography cascade for the visitor wizard ──
  async countries(): Promise<Country[]> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      return [...db.countries];
    }
    return http.get("/geo/countries");
  },

  async states(countryId: string): Promise<State[]> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      return db.states.filter((s) => s.countryId === countryId);
    }
    return http.get(`/geo/countries/${countryId}/states`);
  },

  async cities(stateId: string): Promise<City[]> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      return db.cities.filter((c) => c.stateId === stateId);
    }
    return http.get(`/geo/states/${stateId}/cities`);
  },

  async byState(stateId: string): Promise<Alliance[]> {
    if (API_MODE === "mock") {
      await mockDelay(150);
      return db.alliances.filter((a) => a.stateId === stateId);
    }
    return http.get(`/geo/states/${stateId}/alliances`);
  },
};
