import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { LoginPage } from "@/features/auth/LoginPage";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { SlipsFeedPage } from "@/features/slips/SlipsFeedPage";
import { SlipDetailPage } from "@/features/slips/SlipDetailPage";
import { ReferralForm } from "@/features/slips/ReferralForm";
import { ClosedBusinessForm } from "@/features/slips/ClosedBusinessForm";
import { LearningCreditForm } from "@/features/slips/LearningCreditForm";
import { OneToOneForm } from "@/features/slips/OneToOneForm";
import { MembersPage } from "@/features/members/MembersPage";
import { MemberProfilePage } from "@/features/members/MemberProfilePage";
import { VisitorsHubPage } from "@/features/visitors/VisitorsHubPage";
import { InviteWizard } from "@/features/visitors/InviteWizard";
import { RegisterVisitPage } from "@/features/visitors/RegisterVisitPage";
import { CommunityHubPage } from "@/features/community/CommunityHubPage";
import { GroupDetailPage } from "@/features/community/GroupDetailPage";
import { EventDetailPage } from "@/features/community/EventDetailPage";
import { ProfilePage } from "@/features/profile/ProfilePage";
import { GainsEditor } from "@/features/profile/GainsEditor";
import { TopsEditor } from "@/features/profile/TopsEditor";
import { SettingsPage } from "@/features/profile/SettingsPage";
import { NotificationsPage } from "@/features/notifications/NotificationsPage";
import { TipsPage } from "@/features/notifications/TipsPage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },

      // Slips
      { path: "slips", element: <SlipsFeedPage /> },
      { path: "slips/new/referral", element: <ReferralForm /> },
      { path: "slips/new/closed-business", element: <ClosedBusinessForm /> },
      { path: "slips/new/learning-credit", element: <LearningCreditForm /> },
      { path: "slips/new/one-to-one", element: <OneToOneForm /> },
      { path: "slips/:slipId", element: <SlipDetailPage /> },

      // Members
      { path: "members", element: <MembersPage /> },
      { path: "members/:slug", element: <MemberProfilePage /> },

      // Visitors
      { path: "visitors", element: <VisitorsHubPage /> },
      { path: "visitors/invite", element: <InviteWizard /> },
      { path: "visitors/register", element: <RegisterVisitPage /> },

      // Community
      { path: "community", element: <CommunityHubPage /> },
      { path: "community/groups/:groupId", element: <GroupDetailPage /> },
      { path: "community/events/:eventId", element: <EventDetailPage /> },

      // Profile & settings
      { path: "profile", element: <ProfilePage /> },
      { path: "profile/gains", element: <GainsEditor /> },
      { path: "profile/tops", element: <TopsEditor /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "notifications", element: <NotificationsPage /> },
      { path: "tips", element: <TipsPage /> },

      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
