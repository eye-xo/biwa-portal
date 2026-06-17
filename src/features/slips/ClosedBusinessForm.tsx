import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { REFERRAL_TIERS } from "@/lib/constants";
import { useCreateClosedBusiness } from "@/hooks/useSlips";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { FormShell } from "./FormShell";
import { useRosterOptions } from "./useRosterOptions";

const schema = z.object({
  toMemberId: z.string().min(1, "Select the member you're thanking"),
  amount: z.coerce.number().positive("Enter an amount greater than zero"),
  businessType: z.enum(["new", "repeat"]),
  referralType: z.enum(["inside", "outside", "tier3"]),
  comments: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function ClosedBusinessForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const { options } = useRosterOptions("alliance");
  const { mutateAsync, isPending } = useCreateClosedBusiness();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { businessType: "new", referralType: "inside" },
  });

  async function onSubmit(v: FormValues) {
    await mutateAsync({
      toMemberId: v.toMemberId,
      amount: v.amount,
      businessType: v.businessType,
      referralType: v.referralType,
      comments: v.comments,
    });
    toast.success("Thank-you recorded", "Closed business has been logged.");
    navigate("/slips");
  }

  return (
    <FormShell
      eyebrow="New Slip"
      title="Thank a Member"
      description="Log closed business you won from a member's referral."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Field label="Thank" required error={errors.toMemberId?.message}>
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

        <Field label="Amount (₹)" required error={errors.amount?.message}>
          {(id) => (
            <Input
              id={id}
              type="number"
              inputMode="numeric"
              min={0}
              invalid={!!errors.amount}
              {...register("amount")}
              placeholder="50000"
              className="font-display text-h3"
            />
          )}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Business type" required>
            {(id) => (
              <Select id={id} {...register("businessType")}>
                <option value="new">New business</option>
                <option value="repeat">Repeat business</option>
              </Select>
            )}
          </Field>
          <Field label="Referral type" required>
            {(id) => (
              <Select id={id} {...register("referralType")}>
                {(["inside", "outside", "tier3"] as const).map((t) => (
                  <option key={t} value={t}>
                    {REFERRAL_TIERS[t].label}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        </div>

        <Field label="Comments">
          {(id) => (
            <Textarea id={id} {...register("comments")} placeholder="What was the work?" />
          )}
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => navigate("/slips")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving…" : "Record thank-you"}
          </Button>
        </div>
      </form>
    </FormShell>
  );
}
