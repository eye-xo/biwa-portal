import type { City, Country, Franchise, State } from "@/types";

export const countries: Country[] = [{ id: "co-in", name: "India" }];

export const states: State[] = [
  { id: "st-hr", countryId: "co-in", name: "Haryana" },
  { id: "st-dl", countryId: "co-in", name: "Delhi" },
  { id: "st-mh", countryId: "co-in", name: "Maharashtra" },
  { id: "st-ka", countryId: "co-in", name: "Karnataka" },
  { id: "st-tg", countryId: "co-in", name: "Telangana" },
];

export const cities: City[] = [
  { id: "city-ggn", stateId: "st-hr", name: "Gurugram" },
  { id: "city-del", stateId: "st-dl", name: "New Delhi" },
  { id: "city-mum", stateId: "st-mh", name: "Mumbai" },
  { id: "city-pune", stateId: "st-mh", name: "Pune" },
  { id: "city-blr", stateId: "st-ka", name: "Bangalore" },
  { id: "city-hyd", stateId: "st-tg", name: "Hyderabad" },
];

export const franchises: Franchise[] = [
  {
    id: "fr-ncr",
    name: "BIWA NCR",
    operatorMemberId: "mem-ujjwal",
    countryId: "co-in",
    stateId: "st-hr",
    cityId: "city-ggn",
  },
  {
    id: "fr-west",
    name: "BIWA West",
    operatorMemberId: "mem-rhea",
    countryId: "co-in",
    stateId: "st-mh",
    cityId: "city-mum",
  },
  {
    id: "fr-south",
    name: "BIWA South",
    operatorMemberId: "mem-arjun",
    countryId: "co-in",
    stateId: "st-ka",
    cityId: "city-blr",
  },
];
