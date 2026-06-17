import { type ReactNode, useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  /** "center" = dialog card; "bottom" = mobile bottom-sheet that centres on md+. */
  placement?: "center" | "bottom";
  children: ReactNode;
  className?: string;
}

/**
 * Native <dialog> modal. Includes the mandatory Tailwind v4 centering fix
 * (`fixed inset-0 m-auto h-fit`) — preflight's `* { margin: 0 }` otherwise wins
 * over the UA `dialog { margin: auto }` and pins the dialog top-left.
 */
export function Modal({
  open,
  onClose,
  title,
  placement = "center",
  children,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleClose = () => onClose();
    el.addEventListener("close", handleClose);
    return () => el.removeEventListener("close", handleClose);
  }, [onClose]);

  const bottom = placement === "bottom";

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "backdrop:bg-ink/60 backdrop:backdrop-blur-sm",
        bottom
          ? "fixed inset-x-0 bottom-0 top-auto m-0 w-full max-w-none rounded-t-modal animate-sheet-up md:inset-0 md:bottom-auto md:m-auto md:h-fit md:w-full md:max-w-md md:rounded-modal"
          : "fixed inset-0 m-auto h-fit w-[calc(100%-2rem)] max-w-lg rounded-modal animate-fade-in",
        "border border-line bg-paper p-0 text-body shadow-floating",
        className,
      )}
    >
      {title && (
        <div className="flex items-center justify-between border-b border-line px-card-sm py-4">
          <h2 id={titleId} className="font-display text-h4 text-ink">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-input p-1 text-body-mute hover:bg-ivory hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="size-5" />
          </button>
        </div>
      )}
      <div className="p-card-sm">{children}</div>
    </dialog>
  );
}
