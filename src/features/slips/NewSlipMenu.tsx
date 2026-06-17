import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { SLIP_TYPES } from "@/lib/constants";
import type { SlipType } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { SLIP_ICONS } from "@/components/shared/slipMeta";

const ORDER: SlipType[] = [
  "referral",
  "closed_business",
  "learning_credit",
  "one_to_one",
];

const BLURB: Record<SlipType, string> = {
  referral: "Pass an introduction to a member",
  closed_business: "Thank a member for closed business",
  learning_credit: "Log education or attendance credit",
  one_to_one: "Record a one-to-one meeting",
};

export function NewSlipMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  return (
    <Modal open={open} onClose={onClose} placement="bottom" title="New Slip">
      <ul className="flex flex-col gap-1">
        {ORDER.map((type) => {
          const Icon = SLIP_ICONS[type];
          return (
            <li key={type}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/slips/new/${SLIP_TYPES[type].route}`);
                }}
                className="flex w-full items-center gap-3 rounded-input p-3 text-left transition-colors hover:bg-ivory"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ivory-2 text-gold-2">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-small font-semibold text-ink">
                    {SLIP_TYPES[type].label}
                  </span>
                  <span className="block text-small text-body-mute">
                    {BLURB[type]}
                  </span>
                </span>
                <ChevronRight className="size-4 text-body-mute" />
              </button>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}
