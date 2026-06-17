import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCurrentUser, useUpdateProfile } from "@/hooks/useMembers";
import type { TopsProfile } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";
import { Textarea } from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/Toast";
import { Eyebrow } from "@/components/shared/Eyebrow";

const ROWS: { key: keyof TopsProfile; label: string; long?: boolean }[] = [
  { key: "idealReferral", label: "Ideal Referral" },
  { key: "topProduct", label: "Top Product" },
  { key: "topProblemSolved", label: "Top Problem Solved" },
  { key: "favouriteStory", label: "Favourite Story", long: true },
  { key: "idealReferralPartner", label: "Ideal Referral Partner" },
];

export function TopsEditor() {
  const navigate = useNavigate();
  const toast = useToast();
  const { data: me, isLoading } = useCurrentUser();
  const update = useUpdateProfile();
  const [draft, setDraft] = useState<TopsProfile | null>(null);

  if (isLoading || !me) return <Skeleton className="mx-auto h-96 max-w-xl" />;
  const values = draft ?? me.tops;

  function set(key: keyof TopsProfile, value: string) {
    setDraft({ ...values, [key]: value });
  }

  function save() {
    update.mutate(
      { tops: values },
      {
        onSuccess: () => {
          toast.success("TOPS updated");
          navigate("/profile");
        },
      },
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        to="/profile"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Profile
      </Link>
      <div>
        <Eyebrow className="mb-2">Edit Profile</Eyebrow>
        <h1 className="font-display text-h2 text-ink">TOPS Profile</h1>
      </div>

      <Card className="space-y-4 p-card-sm">
        {ROWS.map((r) => (
          <Field key={r.key} label={r.label}>
            {(id) =>
              r.long ? (
                <Textarea
                  id={id}
                  rows={3}
                  value={values[r.key] ?? ""}
                  onChange={(e) => set(r.key, e.target.value)}
                />
              ) : (
                <Input
                  id={id}
                  value={values[r.key] ?? ""}
                  onChange={(e) => set(r.key, e.target.value)}
                />
              )
            }
          </Field>
        ))}
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate("/profile")}>
            Cancel
          </Button>
          <Button onClick={save} disabled={update.isPending}>
            {update.isPending ? "Saving…" : "Save TOPS"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
