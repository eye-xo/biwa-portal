import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { GeoCascade, type GeoValue } from "./GeoCascade";

type Who = "myself" | "visitor";

export function RegisterVisitPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [who, setWho] = useState<Who>("myself");
  const [geo, setGeo] = useState<GeoValue>({ countryId: "", stateId: "", allianceId: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const ready = geo.allianceId && (who === "myself" || (name && email));

  function submit() {
    toast.success("Visit registered", "We'll confirm the meeting details shortly.");
    navigate("/visitors");
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        to="/visitors"
        className="inline-flex items-center gap-1.5 text-small font-semibold text-body-mute hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Visitors
      </Link>
      <div>
        <Eyebrow className="mb-2">Register a Visit</Eyebrow>
        <h1 className="font-display text-h2 text-ink">Register a Visit</h1>
      </div>

      <Card className="p-card-sm">
        <div className="mb-5 inline-flex rounded-input border border-line bg-ivory/60 p-0.5">
          {(["myself", "visitor"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWho(w)}
              className={cn(
                "rounded-[3px] px-4 py-1.5 text-small font-semibold transition-colors",
                who === w ? "bg-ink text-cream" : "text-body-mute hover:text-body",
              )}
            >
              {w === "myself" ? "Myself" : "A visitor"}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <GeoCascade value={geo} onChange={setGeo} />

          {who === "visitor" && (
            <>
              <Field label="Visitor name" required>
                {(id) => (
                  <Input id={id} value={name} onChange={(e) => setName(e.target.value)} />
                )}
              </Field>
              <Field label="Visitor email" required>
                {(id) => (
                  <Input
                    id={id}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                )}
              </Field>
            </>
          )}

          <div className="flex justify-end pt-1">
            <Button disabled={!ready} onClick={submit}>
              Register visit
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
