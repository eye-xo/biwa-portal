import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCurrentUser, useUpdateProfile } from "@/hooks/useMembers";
import type { GainsProfile } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Skeleton } from "@/components/ui/Skeleton";
import { Textarea } from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/Toast";
import { Eyebrow } from "@/components/shared/Eyebrow";

const ROWS: { key: keyof GainsProfile; label: string }[] = [
  { key: "goals", label: "Goals" },
  { key: "accomplishments", label: "Accomplishments" },
  { key: "interests", label: "Interests" },
  { key: "networks", label: "Networks" },
  { key: "skills", label: "Skills" },
];

export function GainsEditor() {
  const navigate = useNavigate();
  const toast = useToast();
  const { data: me, isLoading } = useCurrentUser();
  const update = useUpdateProfile();
  const [draft, setDraft] = useState<Record<keyof GainsProfile, string> | null>(
    null,
  );

  if (isLoading || !me) return <Skeleton className="mx-auto h-96 max-w-xl" />;

  const values =
    draft ??
    (Object.fromEntries(
      ROWS.map((r) => [r.key, me.gains[r.key].join("\n")]),
    ) as Record<keyof GainsProfile, string>);

  function set(key: keyof GainsProfile, value: string) {
    setDraft({ ...values, [key]: value });
  }

  function save() {
    const gains = Object.fromEntries(
      ROWS.map((r) => [
        r.key,
        values[r.key].split("\n").map((s) => s.trim()).filter(Boolean),
      ]),
    ) as unknown as GainsProfile;
    update.mutate(
      { gains },
      {
        onSuccess: () => {
          toast.success("GAINS updated");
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
        <h1 className="font-display text-h2 text-ink">GAINS Profile</h1>
        <p className="mt-1.5 text-body text-body-mute">One item per line.</p>
      </div>

      <Card className="space-y-4 p-card-sm">
        {ROWS.map((r) => (
          <Field key={r.key} label={r.label}>
            {(id) => (
              <Textarea
                id={id}
                rows={3}
                value={values[r.key]}
                onChange={(e) => set(r.key, e.target.value)}
              />
            )}
          </Field>
        ))}
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate("/profile")}>
            Cancel
          </Button>
          <Button onClick={save} disabled={update.isPending}>
            {update.isPending ? "Saving…" : "Save GAINS"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
