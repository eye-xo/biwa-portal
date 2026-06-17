import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { REFERRAL_INITIAL_STATUS, REFERRAL_TIERS } from "@/lib/constants";
import { useCreateReferral } from "@/hooks/useSlips";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Rating } from "@/components/ui/Rating";
import { FormShell } from "./FormShell";
import { useRosterOptions } from "./useRosterOptions";

const schema = z.object({
  toMemberId: z.string().min(1, "Select who you're referring to"),
  referralType: z.enum(["inside", "outside", "tier3"]),
  referralStatus: z.enum(["told_them_you_would_call", "given_your_card"]),
  contactName: z.string().min(1, "Enter the contact's name"),
  contactPhone: z.string().optional(),
  contactEmail: z.string().email("Enter a valid email").optional().or(z.literal("")),
  hotness: z.number().min(1).max(5),
  comments: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function ReferralForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const toast = useToast();
  const { options } = useRosterOptions("alliance");
  const { mutateAsync, isPending } = useCreateReferral();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      toMemberId: params.get("to") ?? "",
      referralType: "inside",
      referralStatus: "told_them_you_would_call",
      contactName: "",
      hotness: 3,
    },
  });

  const hotness = watch("hotness");

  async function onSubmit(v: FormValues) {
    await mutateAsync({
      toMemberId: v.toMemberId,
      referralType: v.referralType,
      referralStatus: v.referralStatus,
      contact: { name: v.contactName, phone: v.contactPhone, email: v.contactEmail || undefined },
      hotness: v.hotness as 1 | 2 | 3 | 4 | 5,
      comments: v.comments,
    });
    toast.success("Referral sent", "It's now in your Given feed.");
    navigate("/slips");
  }

  return (
    <FormShell
      eyebrow="New Slip"
      title="Give a Referral"
      description="Pass a quality introduction to a fellow member."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Field label="Refer to" required error={errors.toMemberId?.message}>
          {(id) => (
            <Select id={id} invalid={!!errors.toMemberId} {...register("toMemberId")}>
              <option value="">Select a member…</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <Field label="Referral type" required>
          {(id) => (
            <Select id={id} {...register("referralType")}>
              {(["inside", "outside", "tier3"] as const).map((t) => (
                <option key={t} value={t}>
                  {REFERRAL_TIERS[t].label} — {REFERRAL_TIERS[t].help}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Contact name" required error={errors.contactName?.message}>
            {(id) => (
              <Input id={id} invalid={!!errors.contactName} {...register("contactName")} placeholder="Who should they call?" />
            )}
          </Field>
          <Field label="Contact phone">
            {(id) => <Input id={id} type="tel" {...register("contactPhone")} placeholder="+91 …" />}
          </Field>
        </div>

        <Field label="Contact email" error={errors.contactEmail?.message}>
          {(id) => (
            <Input id={id} type="email" invalid={!!errors.contactEmail} {...register("contactEmail")} placeholder="name@company.com" />
          )}
        </Field>

        <Field label="How hot is this referral?" hint="1 = a name to call · 5 = ready to buy">
          {() => (
            <Rating value={hotness} onChange={(v) => setValue("hotness", v)} />
          )}
        </Field>

        <Field label="Status" required>
          {(id) => (
            <Select id={id} {...register("referralStatus")}>
              {REFERRAL_INITIAL_STATUS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <Field label="Comments">
          {(id) => (
            <Textarea id={id} {...register("comments")} placeholder="Context that helps the referral convert." />
          )}
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => navigate("/slips")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Sending…" : "Send referral"}
          </Button>
        </div>
      </form>
    </FormShell>
  );
}
