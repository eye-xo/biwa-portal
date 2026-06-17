import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Mail, MessageSquare, Share2 } from "lucide-react";
import { cn } from "@/lib/cn";
import type { VisitorInvite } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

const CHANNELS = [
  { key: "email", label: "Email", icon: Mail },
  { key: "sms", label: "SMS", icon: MessageSquare },
  { key: "link", label: "Share link", icon: Share2 },
] as const;

export function InviteConfirmation({ invite }: { invite: VisitorInvite }) {
  const toast = useToast();
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]["key"]>("link");
  const shareLink = `biwa.app/${invite.token}`;

  function copy() {
    void navigator.clipboard?.writeText(`https://${shareLink}`);
    toast.success("Link copied", "Share it with your guest.");
  }

  return (
    <Card className="p-card-sm text-center">
      <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-gold-3/60 text-gold-2">
        <Check className="size-7" />
      </span>
      <h2 className="mt-4 font-display text-h2 text-ink">
        Invitation <span className="italic text-gold">ready</span>
      </h2>
      <p className="mt-2 text-body text-body-mute">
        {invite.visitor.firstName} {invite.visitor.lastName} has been invited. Choose
        how you'd like to send it.
      </p>

      <div className="mt-5 flex justify-center gap-2">
        {CHANNELS.map((c) => {
          const Icon = c.icon;
          const active = c.key === channel;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setChannel(c.key)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-card border px-5 py-3 text-small font-semibold transition-colors",
                active
                  ? "border-gold bg-gold-3/30 text-ink"
                  : "border-line text-body-mute hover:border-ink/30",
              )}
            >
              <Icon className="size-5" />
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-input border border-line bg-ivory/60 px-3 py-2.5">
        <span className="flex-1 truncate text-left font-mono text-mono text-body-2">
          {shareLink}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 rounded-input px-2 py-1 text-small font-semibold text-gold-2 hover:text-gold"
        >
          <Copy className="size-4" /> Copy
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <Link
          to="/visitors"
          className="text-small font-semibold text-body-mute hover:text-ink"
        >
          Back to Visitors
        </Link>
      </div>
      <div className="mt-3">
        <Button onClick={() => toast.success("Invitation sent", `Sent via ${channel}.`)}>
          Send invitation
        </Button>
      </div>
    </Card>
  );
}
