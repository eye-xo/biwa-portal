// ─── Enums / unions ────────────────────────────────────────────────
export type Role = "member" | "leadership" | "franchise" | "ho_admin" | "visitor";
export type MembershipStatus = "active" | "pending" | "lapsed" | "expired";

export type SlipType =
  | "referral"
  | "closed_business"
  | "learning_credit"
  | "one_to_one";
export type ReferralTier = "inside" | "outside" | "tier3"; // same / other Alliance / external
export type ReferralStatus =
  | "open"
  | "told_them_you_would_call"
  | "given_your_card"
  | "no_response"
  | "got_the_business"
  | "did_not_get_the_business"
  | "not_a_good_fit"
  | "confidential";
export type BusinessType = "new" | "repeat";
export type MeetingType = "in_person" | "online";
export type StatPeriod = "6m" | "12m" | "lifetime";
export type Visibility = "all" | "connections" | "none";
export type ConnectionStatus = "pending" | "accepted" | "ignored" | "rejected";

// ─── Geography & taxonomy ──────────────────────────────────────────
export interface Country {
  id: string;
  name: string;
}
export interface State {
  id: string;
  countryId: string;
  name: string;
}
export interface City {
  id: string;
  stateId: string;
  name: string;
}
export interface Category {
  id: string;
  name: string;
  slug: string;
}

// ─── Org hierarchy ─────────────────────────────────────────────────
export interface Franchise {
  id: string;
  name: string;
  operatorMemberId: string;
  countryId: string;
  stateId: string;
  cityId?: string;
}
export interface Alliance {
  id: string;
  name: string;
  slug: string;
  cityId: string;
  stateId: string;
  countryId: string;
  franchiseId: string;
  meetingDay: string;
  meetingCadence: "biweekly" | "weekly";
  meetingType: MeetingType;
  meetingLocation: string;
  memberCap: number;
  memberCount: number;
  leadershipMemberIds: string[];
  healthScore?: number;
}

// ─── Member ────────────────────────────────────────────────────────
export interface MemberBio {
  previousJobs?: string;
  spouse?: string;
  children?: string;
  pets?: string;
  hobbies?: string;
  cityOfResidence?: string;
  yearsInCity?: number;
}
export interface GainsProfile {
  goals: string[];
  accomplishments: string[];
  interests: string[];
  networks: string[];
  skills: string[];
}
export interface TopsProfile {
  idealReferral: string;
  topProduct: string;
  topProblemSolved: string;
  favouriteStory?: string;
  idealReferralPartner: string;
}
export interface Member {
  id: string;
  slug: string;
  name: string;
  avatarUrl?: string;
  role: Role;
  allianceId: string;
  categoryId: string;
  classification: string;
  status: MembershipStatus;
  joinedAt: string;
  renewalDueAt: string;
  // business
  company: string;
  specialty: string;
  website?: string;
  businessDescription: string;
  services: string[];
  contact: { phone?: string; email?: string; whatsapp?: string };
  address?: { line1?: string; city?: string; state?: string; country?: string };
  // profile content
  bio: MemberBio;
  gains: GainsProfile;
  tops: TopsProfile;
  weeklyPresentations: string[];
  // computed (precomputed in mock; backend in Phase 2)
  credibilityScore: number;
  privacy: {
    testimonials: Visibility;
    gallery: Visibility;
    email: Visibility;
    contact: Visibility;
  };
}

// ─── Slips (the core) ──────────────────────────────────────────────
export interface BaseSlip {
  id: string;
  type: SlipType;
  fromMemberId: string;
  createdAt: string;
  comments?: string;
}
export interface ReferralSlip extends BaseSlip {
  type: "referral";
  toMemberId: string;
  referralType: ReferralTier;
  referralStatus: ReferralStatus;
  contact: { name: string; phone?: string; email?: string };
  hotness: 1 | 2 | 3 | 4 | 5;
  statusComment?: string;
}
export interface ClosedBusinessSlip extends BaseSlip {
  type: "closed_business";
  toMemberId: string;
  amount: number;
  businessType: BusinessType;
  referralType: ReferralTier;
}
export interface LearningCreditSlip extends BaseSlip {
  type: "learning_credit";
  creditType: string;
  creditsPerCourse: number;
  quantity: number;
  totalCredits: number;
  date: string;
}
export interface OneToOneSlip extends BaseSlip {
  type: "one_to_one";
  withMemberId: string;
  initiatedByMemberId: string;
  date: string;
  location: string;
  topicsOfConversation: string;
  notes?: string;
}
export type Slip =
  | ReferralSlip
  | ClosedBusinessSlip
  | LearningCreditSlip
  | OneToOneSlip;

// Input types (what create forms produce)
export type ReferralSlipInput = Omit<
  ReferralSlip,
  "id" | "type" | "fromMemberId" | "createdAt" | "referralStatus"
> & { referralStatus?: ReferralStatus };
export type ClosedBusinessInput = Omit<
  ClosedBusinessSlip,
  "id" | "type" | "fromMemberId" | "createdAt"
>;
export type LearningCreditInput = Omit<
  LearningCreditSlip,
  "id" | "type" | "fromMemberId" | "createdAt" | "totalCredits"
>;
export type OneToOneInput = Omit<
  OneToOneSlip,
  "id" | "type" | "fromMemberId" | "createdAt" | "initiatedByMemberId"
>;

// ─── Meetings & attendance ─────────────────────────────────────────
export interface Meeting {
  id: string;
  allianceId: string;
  date: string;
  type: MeetingType;
  location: string;
  speakerMemberIds: string[];
  expectedVisitorCount: number;
  chapterTotalClosedBusiness: number;
}

// ─── Visitors ──────────────────────────────────────────────────────
export interface VisitorInvite {
  id: string;
  allianceId: string;
  visitor: {
    title?: string;
    firstName: string;
    lastName: string;
    company?: string;
    email: string;
    phone?: string;
  };
  invitedByMemberId: string;
  channel: "email" | "sms" | "link";
  token: string;
  status: "invited" | "rsvped" | "attended" | "applied" | "converted";
  createdAt: string;
}
export type VisitorInviteInput = Omit<
  VisitorInvite,
  "id" | "token" | "status" | "createdAt" | "invitedByMemberId"
>;

// ─── Community ─────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  body: string;
  createdAt: string;
  displayOnProfile: boolean;
}
export interface Connection {
  id: string;
  memberId: string;
  connectedMemberId: string;
  status: ConnectionStatus;
  createdAt: string;
}
export interface ConnectionRequest {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  message?: string;
  status: ConnectionStatus;
  createdAt: string;
}
export interface Group {
  id: string;
  name: string;
  description: string;
  type: string;
  accessType: "public" | "private";
  language: string;
  creatorMemberId: string;
  memberCount: number;
  createdAt: string;
  lastPostAt?: string;
}
export interface GroupPost {
  id: string;
  groupId: string;
  authorMemberId: string;
  title: string;
  body: string;
  createdAt: string;
  commentCount: number;
}
export interface Event {
  id: string;
  title: string;
  type: string;
  description: string;
  location: string;
  startAt: string;
  endAt: string;
  costMembers?: number;
  costNonMembers?: number;
  registrationUrl?: string;
}

// ─── Notifications & tips ──────────────────────────────────────────
export interface Notification {
  id: string;
  type: string;
  actorMemberId?: string;
  message: string;
  createdAt: string;
  read: boolean;
}
export interface Tip {
  id: string;
  category: "networking" | "membership" | "product";
  title: string;
  body: string;
  date: string;
}

// ─── Dashboard aggregate (what the Home screen reads) ──────────────
export interface StatBlock {
  oneToOnes: number;
  referralsGiven: number;
  referralsReceived: number;
  closedBusinessGivenCount: number;
  revenueReceived: number;
  visitors: number;
  learningCredits: number;
}
export interface DashboardData {
  member: Member;
  nextMeeting: Meeting | null;
  weeklySlipTotals: {
    closedBusiness: number;
    referrals: number;
    learningCredits: number;
    oneToOnes: number;
  };
  stats: Record<StatPeriod, StatBlock>;
}
