import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateOneToOne } from "@/hooks/useSlips";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { FormShell } from "./FormShell";
import { useRosterOptions } from "./useRosterOptions";

const schema = z.object({
  withMemberId: z.string().min(1, "Select who you met"),
  date: z.string().min(1, "Pick a date"),
  location: z.string().min(1, "Where did you meet?"),
  topicsOfConversation: z.string().min(1, "What did you discuss?"),
  notes: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export function OneToOneForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const { options } = useRosterOptions("alliance");
  const { mutateAsync, isPending } = useCreateOneToOne();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(v: FormValues) {
    await mutateAsync(v);
    toast.success("One-to-One logged", "Your meeting has been recorded.");
    navigate("/slips");
  }

  return (
    <FormShell
      eyebrow="New Slip"
      title="Log a One-to-One"
      description="Record a one-to-one meeting with a fellow member."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Field label="Met with" required error={errors.withMemberId?.message}>
          {(id) => (
            <Select id={id} invalid={!!errors.withMemberId} {...register("withMemberId")}>
              <option value="">Select a member…</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date" required error={errors.date?.message}>
            {(id) => <Input id={id} type="date" invalid={!!errors.date} {...register("date")} />}
          </Field>
          <Field label="Location" required error={errors.location?.message}>
            {(id) => <Input id={id} invalid={!!errors.location} {...register("location")} placeholder="Café, office, online…" />}
          </Field>
        </div>

        <Field label="Topics of conversation" required error={errors.topicsOfConversation?.message}>
          {(id) => (
            <Input id={id} invalid={!!errors.topicsOfConversation} {...register("topicsOfConversation")} placeholder="What did you cover?" />
          )}
        </Field>

        <Field label="Notes">
          {(id) => <Textarea id={id} {...register("notes")} placeholder="Action items, follow-ups…" />}
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => navigate("/slips")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving…" : "Log meeting"}
          </Button>
        </div>
      </form>
    </FormShell>
  );
}
