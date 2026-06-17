import { useState } from "react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Tabs } from "@/components/ui/Tabs";
import { ConnectionsTab } from "./ConnectionsTab";
import { EventsTab } from "./EventsTab";
import { GroupsTab } from "./GroupsTab";
import { TestimonialsTab } from "./TestimonialsTab";

type Tab = "groups" | "connections" | "testimonials" | "events";

export function CommunityHubPage() {
  const [tab, setTab] = useState<Tab>("groups");

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="The Network"
        title="Community"
        description="Groups, connections, testimonials and events across BIWA."
      />

      <Tabs<Tab>
        items={[
          { value: "groups", label: "Groups" },
          { value: "connections", label: "Connections" },
          { value: "testimonials", label: "Testimonials" },
          { value: "events", label: "Events" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "groups" && <GroupsTab />}
      {tab === "connections" && <ConnectionsTab />}
      {tab === "testimonials" && <TestimonialsTab />}
      {tab === "events" && <EventsTab />}
    </div>
  );
}
