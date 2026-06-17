import { useState } from "react";
import { Quote, Trash2 } from "lucide-react";
import { timeAgo } from "@/lib/format";
import {
  useDeleteTestimonial,
  useGivenTestimonials,
  useReceivedTestimonials,
  useSetTestimonialDisplay,
} from "@/hooks/useCommunity";
import { useMemberLookup } from "@/hooks/useMembers";
import type { Testimonial } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonList } from "@/components/ui/Skeleton";
import { Tabs } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { WriteTestimonialModal } from "./WriteTestimonialModal";

type Dir = "received" | "given";

export function TestimonialsTab() {
  const [dir, setDir] = useState<Dir>("received");
  const [writeOpen, setWriteOpen] = useState(false);
  const received = useReceivedTestimonials();
  const given = useGivenTestimonials();
  const list = dir === "received" ? received : given;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Tabs<Dir>
          items={[
            { value: "received", label: "Received" },
            { value: "given", label: "Given" },
          ]}
          value={dir}
          onChange={setDir}
          className="border-b-0"
        />
        <Button size="sm" onClick={() => setWriteOpen(true)}>
          Write one
        </Button>
      </div>

      {list.isLoading ? (
        <SkeletonList rows={3} />
      ) : !list.data?.length ? (
        <EmptyState
          icon={Quote}
          title={dir === "received" ? "No testimonials yet" : "You haven't written any"}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {list.data.map((t) => (
            <TestimonialRow key={t.id} testimonial={t} mine={dir === "given"} />
          ))}
        </div>
      )}

      <WriteTestimonialModal open={writeOpen} onClose={() => setWriteOpen(false)} />
    </div>
  );
}

function TestimonialRow({
  testimonial: t,
  mine,
}: {
  testimonial: Testimonial;
  mine: boolean;
}) {
  const lookup = useMemberLookup();
  const setDisplay = useSetTestimonialDisplay();
  const del = useDeleteTestimonial();
  const toast = useToast();
  const other = lookup(mine ? t.toMemberId : t.fromMemberId);

  return (
    <Card className="p-card-sm">
      <Quote className="size-5 text-gold" aria-hidden="true" />
      <p className="mt-2 text-body text-body-2">{t.body}</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-small text-body-mute">
          {mine ? "To " : "From "}
          <span className="font-semibold text-ink">{other?.name}</span> ·{" "}
          {timeAgo(t.createdAt)}
        </p>
        {mine && (
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-small text-body-mute">
              <input
                type="checkbox"
                checked={t.displayOnProfile}
                onChange={(e) =>
                  setDisplay.mutate({ id: t.id, display: e.target.checked })
                }
                className="accent-gold"
              />
              On profile
            </label>
            <button
              type="button"
              onClick={() =>
                del.mutate(t.id, {
                  onSuccess: () => toast.success("Testimonial deleted"),
                })
              }
              aria-label="Delete"
              className="text-body-mute hover:text-danger"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
