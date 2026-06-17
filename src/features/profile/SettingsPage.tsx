import { useState } from "react";
import { useCurrentUser, useUpdateProfile } from "@/hooks/useMembers";
import type { Member, Visibility } from "@/types";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { SectionHeader } from "@/components/shared/SectionHeader";

type Privacy = Member["privacy"];

const SECTIONS: { key: keyof Privacy; label: string; help: string }[] = [
  { key: "testimonials", label: "Testimonials", help: "Who can see testimonials on your profile" },
  { key: "gallery", label: "Picture Gallery", help: "Who can see your photo gallery" },
  { key: "email", label: "Email", help: "Who can see your email address" },
  { key: "contact", label: "Contact details", help: "Who can see your phone & address" },
];

const OPTIONS: { value: Visibility; label: string }[] = [
  { value: "all", label: "Everyone" },
  { value: "connections", label: "Connections" },
  { value: "none", label: "Only me" },
];

export function SettingsPage() {
  const toast = useToast();
  const { data: me, isLoading } = useCurrentUser();
  const update = useUpdateProfile();
  const [draft, setDraft] = useState<Privacy | null>(null);

  if (isLoading || !me) return <Skeleton className="h-80 w-full" />;
  const privacy = draft ?? me.privacy;

  function set(key: keyof Privacy, value: Visibility) {
    setDraft({ ...privacy, [key]: value });
  }

  function save() {
    update.mutate(
      { privacy },
      { onSuccess: () => toast.success("Privacy settings saved") },
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Account"
        title="Settings"
        description="Control what other members can see."
      />

      <Card className="divide-y divide-line p-card-sm">
        {SECTIONS.map((s) => (
          <div
            key={s.key}
            className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-small font-semibold text-ink">{s.label}</p>
              <p className="text-small text-body-mute">{s.help}</p>
            </div>
            <div className="inline-flex rounded-input border border-line bg-ivory/60 p-0.5">
              {OPTIONS.map((o) => {
                const active = privacy[s.key] === o.value;
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => set(s.key, o.value)}
                    className={cn(
                      "rounded-[3px] px-3 py-1.5 text-small font-semibold transition-colors",
                      active ? "bg-ink text-cream" : "text-body-mute hover:text-body",
                    )}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </Card>

      <div className="flex justify-end">
        <Button onClick={save} disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </div>
  );
}
