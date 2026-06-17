import type { Meeting } from "@/types";

export const meetings: Meeting[] = [
  {
    id: "mtg-1",
    allianceId: "all-alchemist",
    date: "2026-06-26T07:30:00Z",
    type: "in_person",
    location: "Hyatt Regency, Gurugram",
    speakerMemberIds: ["mem-priya", "mem-rohan"],
    expectedVisitorCount: 5,
    chapterTotalClosedBusiness: 4820000,
  },
  {
    id: "mtg-2",
    allianceId: "all-meridian",
    date: "2026-06-24T07:30:00Z",
    type: "in_person",
    location: "The Taj Lands End, Bandra West",
    speakerMemberIds: ["mem-devika"],
    expectedVisitorCount: 3,
    chapterTotalClosedBusiness: 2110000,
  },
  {
    id: "mtg-3",
    allianceId: "all-summit",
    date: "2026-06-23T07:30:00Z",
    type: "online",
    location: "Online · BIWA Live",
    speakerMemberIds: ["mem-meera"],
    expectedVisitorCount: 2,
    chapterTotalClosedBusiness: 980000,
  },
  {
    id: "mtg-4",
    allianceId: "all-pinnacle",
    date: "2026-06-25T07:30:00Z",
    type: "in_person",
    location: "The Lodhi, New Delhi",
    speakerMemberIds: ["mem-tanvi"],
    expectedVisitorCount: 4,
    chapterTotalClosedBusiness: 1340000,
  },
];
