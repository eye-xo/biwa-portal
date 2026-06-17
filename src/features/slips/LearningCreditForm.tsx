import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateLearningCredit } from "@/hooks/useSlips";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormShell } from "./FormShell";

const CREDIT_TYPES = [
  "2 Hours of BIWA University / In-Person Learning",
  "4 Hours of BIWA University / Online Learning",
  "1 Hour Mentor Session",
  "Conference Attendance",
];

const schema = z.object({
  creditType: z.string().min(1, "Select a credit type"),
  creditsPerCourse: z.coerce.number().positive(),
  quantity: z.coerce.number().int().positive(),
  date: z.string().min(1, "Pick a date"),
});
type FormValues = z.infer<typeof schema>;

export function LearningCreditForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const { mutateAsync, isPending } = useCreateLearningCredit();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { creditType: CREDIT_TYPES[0], creditsPerCourse: 2, quantity: 1 },
  });

  const total = (Number(watch("creditsPerCourse")) || 0) * (Number(watch("quantity")) || 0);

  async function onSubmit(v: FormValues) {
    await mutateAsync(v);
    toast.success("Learning credit logged", `${total} credits added.`);
    navigate("/slips");
  }

  return (
    <FormShell
      eyebrow="New Slip"
      title="Log a Learning Credit"
      description="Record continuing-education and attendance credits."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Field label="Credit type" required error={errors.creditType?.message}>
          {(id) => (
            <Select id={id} {...register("creditType")}>
              {CREDIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Credits per course" required>
            {(id) => (
              <Input id={id} type="number" min={0} step="0.5" {...register("creditsPerCourse")} />
            )}
          </Field>
          <Field label="Quantity" required>
            {(id) => <Input id={id} type="number" min={1} {...register("quantity")} />}
          </Field>
        </div>

        <Field label="Date" required error={errors.date?.message}>
          {(id) => <Input id={id} type="date" invalid={!!errors.date} {...register("date")} />}
        </Field>

        <div className="rounded-input bg-ivory/60 px-4 py-3 text-small text-body-2">
          Total credits:{" "}
          <span className="font-display text-h4 text-gold-2">{total}</span>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => navigate("/slips")}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving…" : "Log credit"}
          </Button>
        </div>
      </form>
    </FormShell>
  );
}
