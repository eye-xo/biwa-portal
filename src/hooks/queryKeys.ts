/** Namespaced query keys so mutations can invalidate precisely (Architecture §7). */
export const qk = {
  currentUser: ["currentUser"] as const,
  dashboard: ["dashboard"] as const,

  members: ["members"] as const,
  roster: (allianceId: string) => ["members", "roster", allianceId] as const,
  memberSearch: (q: string) => ["members", "search", q] as const,
  member: (slug: string) => ["member", slug] as const,
  memberById: (id: string) => ["member", "id", id] as const,
  memberSlips: (id: string) => ["member", id, "slips"] as const,
  memberTestimonials: (id: string) => ["member", id, "testimonials"] as const,

  alliances: ["alliances"] as const,
  alliance: (id: string) => ["alliance", id] as const,
  countries: ["geo", "countries"] as const,
  states: (countryId: string) => ["geo", "states", countryId] as const,
  cities: (stateId: string) => ["geo", "cities", stateId] as const,
  alliancesByState: (stateId: string) => ["geo", "alliances", stateId] as const,

  slips: ["slips"] as const,
  feed: (dir: string) => ["slips", "feed", dir] as const,
  slip: (id: string) => ["slips", id] as const,

  visitors: ["visitors"] as const,

  groups: ["groups"] as const,
  group: (id: string) => ["group", id] as const,
  groupPosts: (id: string) => ["group", id, "posts"] as const,
  events: ["events"] as const,
  event: (id: string) => ["event", id] as const,
  connections: ["connections"] as const,
  connectionRequests: ["connections", "requests"] as const,
  testimonialsGiven: ["testimonials", "given"] as const,
  testimonialsReceived: ["testimonials", "received"] as const,

  notifications: ["notifications"] as const,
  tips: ["tips"] as const,
};
