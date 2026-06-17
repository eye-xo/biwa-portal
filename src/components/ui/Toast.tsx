import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  CheckCircle2,
  Info,
  TriangleAlert,
  X,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/cn";

type ToastVariant = "success" | "error" | "warning" | "info";

interface Toast {
  id: number;
  variant: ToastVariant;
  title: string;
  description?: string;
}

interface ToastApi {
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const ICONS: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  warning: TriangleAlert,
  info: Info,
};

const ACCENTS: Record<ToastVariant, string> = {
  success: "text-success",
  error: "text-danger",
  warning: "text-gold-2",
  info: "text-body-2",
};

let counter = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const push = useCallback(
    (variant: ToastVariant, title: string, description?: string) => {
      const id = ++counter;
      setToasts((t) => [...t, { id, variant, title, description }]);
      setTimeout(() => dismiss(id), 5000);
    },
    [dismiss],
  );

  const api = useMemo<ToastApi>(
    () => ({
      success: (t, d) => push("success", t, d),
      error: (t, d) => push("error", t, d),
      warning: (t, d) => push("warning", t, d),
      info: (t, d) => push("info", t, d),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex flex-col items-center gap-2 p-4 md:bottom-4 md:right-4 md:left-auto md:items-end">
        {toasts.map((t) => {
          const Icon = ICONS[t.variant];
          const assertive = t.variant === "error" || t.variant === "warning";
          return (
            <div
              key={t.id}
              role={assertive ? "alert" : "status"}
              aria-live={assertive ? "assertive" : "polite"}
              className="animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-card border border-line bg-paper p-3.5 shadow-floating"
            >
              <Icon className={cn("mt-0.5 size-5 shrink-0", ACCENTS[t.variant])} />
              <div className="min-w-0 flex-1">
                <p className="text-small font-semibold text-ink">{t.title}</p>
                {t.description && (
                  <p className="mt-0.5 text-small text-body-mute">{t.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss"
                className="rounded-input p-0.5 text-body-mute hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
