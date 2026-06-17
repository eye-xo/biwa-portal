import { useState } from "react";
import { useCreateTestimonial } from "@/hooks/useCommunity";
import { useCurrentUser, useMembers } from "@/hooks/useMembers";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { useToast } from "@/components/ui/Toast";

export function WriteTestimonialModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const toast = useToast();
  const { data: me } = useCurrentUser();
  const { data: members } = useMembers();
  const create = useCreateTestimonial();
  const [toMemberId, setToMemberId] = useState("");
  const [body, setBody] = useState("");

  const options = (members ?? []).filter((m) => m.id !== me?.id);

  function submit() {
    if (!toMemberId || !body.trim()) {
      toast.warning("Add a member and a few words");
      return;
    }
    create.mutate(
      { toMemberId, body: body.trim() },
      {
        onSuccess: () => {
          toast.success("Testimonial published");
          setToMemberId("");
          setBody("");
          onClose();
        },
      },
    );
  }

  return (
    <Modal open={open} onClose={onClose} title="Write a testimonial">
      <div className="space-y-4">
        <Field label="For" required>
          {(id) => (
            <Select id={id} value={toMemberId} onChange={(e) => setToMemberId(e.target.value)}>
              <option value="">Select a member…</option>
              {options.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} · {m.classification}
                </option>
              ))}
            </Select>
          )}
        </Field>
        <Field label="Testimonial" required>
          {(id) => (
            <Textarea
              id={id}
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share how this member helped you or your referrals."
            />
          )}
        </Field>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} disabled={create.isPending}>
            {create.isPending ? "Publishing…" : "Publish"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
