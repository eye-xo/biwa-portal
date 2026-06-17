import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

const CONTROL =
  "w-full rounded-input border border-line bg-paper px-3.5 py-2.5 text-body text-ink placeholder:text-body-mute transition-colors focus-visible:outline-none focus-visible:border-gold focus-visible:ring-1 focus-visible:ring-gold disabled:opacity-50";

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
>(function Input({ className, invalid, ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={cn(CONTROL, invalid && "border-danger focus-visible:border-danger focus-visible:ring-danger", className)}
      {...rest}
    />
  );
});

export { CONTROL as controlClasses };
