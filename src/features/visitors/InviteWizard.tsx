import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft } from "lucide-react";
import { useCreateInvite } from "@/hooks/useVisitors";
import type { VisitorInvite } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Stepper } from "@/components/ui/Stepper";
import { Eyebrow } from "@/components/shared/Eyebrow";
import { GeoCascade, type GeoValue } from "./GeoCascade";
import { InviteConfirmation } from "./InviteConfirmation";

const detailsSchema = z.object({
  title: z.string().optional(),
  firstName: z.string().min(1, "Enter a first name"),
  lastName: z.string().min(1, "Enter a last name"),
  company: z.string().optional(),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
});
type Details = z.infer<typeof detailsSchema>;

const STEPS = ["Alliance", "Visitor", "Confirm"];

export function InviteWizard() {
  const [step, setStep] = useState(0);
  const [geo, setGeo] = useState<GeoValue>({ countryId: "", stateId: "", allianceId: "" });
  const [invite, setInvite] = useState<VisitorInvite | null>(null);
  const { mutateAsync, isPending } = useCreateInvite();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Details>({ resolver: zodResolver(detailsSchema) });

  async function onSubmitDetails(v: Details) {
    const created = await mutateAsync({
      allianceId: geo.allianceId,
      channel: "link",
      visitor: {
        title: v.title,
        firstName: v.firstName,
        lastName: v.lastName,
        company: v.company,
        email: v.email,
        phone: v.phone,
      },
    });
    setInvite(created);
    setStep(2);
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
        <Eyebrow className="mb-2">Invite to my Alliance</Eyebrow>
        <h1 className="font-display text-h2 text-ink">Invite a Visitor</h1>
      </div>

      <Stepper steps={STEPS} current={step} className="px-1" />

      {step === 0 && (
        <Card className="p-card-sm">
          <GeoCascade value={geo} onChange={setGeo} />
          <div className="mt-5 flex justify-end">
            <Button disabled={!geo.allianceId} onClick={() => setStep(1)}>
              Continue
            </Button>
          </div>
        </Card>
      )}

      {step === 1 && (
        <Card className="p-card-sm">
          <form onSubmit={handleSubmit(onSubmitDetails)} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[100px_1fr]">
              <Field label="Title">
                {(id) => (
                  <Select id={id} {...register("title")}>
                    <option value="">—</option>
                    {["Mr", "Ms", "Mrs", "Dr", "Mx"].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="First name" required error={errors.firstName?.message}>
                {(id) => (
                  <Input id={id} invalid={!!errors.firstName} {...register("firstName")} />
                )}
              </Field>
            </div>
            <Field label="Last name" required error={errors.lastName?.message}>
              {(id) => (
                <Input id={id} invalid={!!errors.lastName} {...register("lastName")} />
              )}
            </Field>
            <Field label="Company">
              {(id) => <Input id={id} {...register("company")} />}
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" required error={errors.email?.message}>
                {(id) => (
                  <Input id={id} type="email" invalid={!!errors.email} {...register("email")} />
                )}
              </Field>
              <Field label="Phone">
                {(id) => <Input id={id} type="tel" {...register("phone")} placeholder="+91 …" />}
              </Field>
            </div>
            <div className="flex justify-between pt-2">
              <Button variant="secondary" onClick={() => setStep(0)}>
                Back
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating…" : "Create invitation"}
              </Button>
            </div>
          </form>
        </Card>
      )}

      {step === 2 && invite && <InviteConfirmation invite={invite} />}
    </div>
  );
}
