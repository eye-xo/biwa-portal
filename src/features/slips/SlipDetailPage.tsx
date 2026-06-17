import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  REFERRAL_STATUS_LABELS,
  REFERRAL_STATUS_OPTIONS,
  REFERRAL_TIERS,
  SLIP_TYPES,
} from "@/lib/constants";
import { formatDate, formatINR, timeAgo } from "@/lib/format";
import { useSlip, useUpdateReferralStatus } from "@/hooks/useSlips";
import { useMemberLookup } from "@/hooks/useMembers";
import type { ReferralSlip, ReferralStatus, Slip } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { Textarea } from "@/components/ui/Textarea";
import { Rating } from "@/components/ui/Rating";
import { useToast } from "@/components/ui/Toast";
import { SLIP_ICONS, counterpartId } from "@/components/shared/slipMeta";

export function SlipDetailPage() {
  const { slipId } = useParams();
  const { data: slip, isLoading } = useSlip(slipId);
  const lookup = useMemberLookup();

  if (isLoading) return <Skeleton className="mx-auto h-80 max-w-xl" />;
  if (!slip)
    return (
      <EmptyState title="Slip not found" description="This slip may have been removed." />
    );

  const Icon = SLIP_ICONS[slip.type];
  const otherId = counterpartId(slip);
  const otherName = otherId ? (lookup(otherId)?.name ?? "A member") : null;

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        to="/slips"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Back to slips
      </Link>

      <Card className="p-card-sm">
        <div className="flex items-start gap-4">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory-2 text-gold-2">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-h3 text-ink">
              {SLIP_TYPES[slip.type].label}
            </h1>
            {otherName && (
              <p className="text-body text-body-2">with {otherName}</p>
            )}
            <p className="mt-0.5 text-small text-body-mute">
              {timeAgo(slip.createdAt)} · {formatDate(slip.createdAt)}
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-3 border-t border-line pt-5">
          <SlipBody slip={slip} />
          {slip.comments && <Row label="Comments" value={slip.comments} />}
        </dl>
      </Card>

      {slip.type === "referral" && <StatusUpdater slip={slip} />}
    </div>
  );
}

function SlipBody({ slip }: { slip: Slip }) {
  switch (slip.type) {
    case "referral":
      return (
        <>
          <Row label="Contact" value={slip.contact.name} />
          {slip.contact.phone && <Row label="Phone" value={slip.contact.phone} />}
          {slip.contact.email && <Row label="Email" value={slip.contact.email} />}
          <Row label="Type" value={REFERRAL_TIERS[slip.referralType].label} />
          <Row label="Status">
            <Badge tone={slip.referralStatus === "got_the_business" ? "success" : "gold"}>
              {REFERRAL_STATUS_LABELS[slip.referralStatus]}
            </Badge>
          </Row>
          <Row label="Hotness">
            <Rating value={slip.hotness} readOnly size="sm" />
          </Row>
          {slip.statusComment && <Row label="Status note" value={slip.statusComment} />}
        </>
      );
    case "closed_business":
      return (
        <>
          <Row label="Amount">
            <span className="font-display text-h3 text-gold-2">
              {formatINR(slip.amount)}
            </span>
          </Row>
          <Row label="Business" value={slip.businessType === "new" ? "New" : "Repeat"} />
          <Row label="Type" value={REFERRAL_TIERS[slip.referralType].label} />
        </>
      );
    case "learning_credit":
      return (
        <>
          <Row label="Credit" value={slip.creditType} />
          <Row label="Per course" value={String(slip.creditsPerCourse)} />
          <Row label="Quantity" value={String(slip.quantity)} />
          <Row label="Total credits" value={String(slip.totalCredits)} />
          <Row label="Date" value={formatDate(slip.date)} />
        </>
      );
    case "one_to_one":
      return (
        <>
          <Row label="Date" value={formatDate(slip.date)} />
          <Row label="Location" value={slip.location} />
          <Row label="Topics" value={slip.topicsOfConversation} />
          {slip.notes && <Row label="Notes" value={slip.notes} />}
        </>
      );
  }
}

function Row({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-small text-body-mute">{label}</dt>
      <dd className="text-right text-body text-body">{children ?? value}</dd>
    </div>
  );
}

function StatusUpdater({ slip }: { slip: ReferralSlip }) {
  const toast = useToast();
  const { mutateAsync, isPending } = useUpdateReferralStatus();
  const [status, setStatus] = useState<ReferralStatus>(
    REFERRAL_STATUS_OPTIONS[0].value,
  );
  const [comment, setComment] = useState("");

  async function submit() {
    await mutateAsync({ id: slip.id, status, comment: comment || undefined });
    toast.success("Status updated", REFERRAL_STATUS_LABELS[status]);
    setComment("");
  }

  return (
    <Card className="p-card-sm">
      <h2 className="font-display text-h4 text-ink">Update referral status</h2>
      <div className="mt-4 space-y-4">
        <Field label="New status">
          {(id) => (
            <Select
              id={id}
              value={status}
              onChange={(e) => setStatus(e.target.value as ReferralStatus)}
            >
              {REFERRAL_STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Comment">
          {(id) => (
            <Textarea
              id={id}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Optional note on the outcome."
            />
          )}
        </Field>
        <div className="flex justify-end">
          <Button onClick={submit} disabled={isPending}>
            {isPending ? "Updating…" : "Update status"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
