import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/shared/Eyebrow";

/** Consistent chrome for the slip create forms: back link, heading, card body. */
export function FormShell({
  eyebrow,
  title,
  description,
  backTo = "/slips",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  backTo?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        to={backTo}
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Back
      </Link>
      <div>
        <Eyebrow className="mb-2">{eyebrow}</Eyebrow>
        <h1 className="font-display text-h2 text-ink">{title}</h1>
        {description && (
          <p className="mt-1.5 text-body text-body-mute">{description}</p>
        )}
      </div>
      <Card className="p-card-sm">{children}</Card>
    </div>
  );
}
