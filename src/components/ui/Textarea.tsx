import { type TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";
import { controlClasses } from "./Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(function Textarea({ className, invalid, rows = 3, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        controlClasses,
        "resize-y leading-relaxed",
        invalid && "border-danger focus-visible:border-danger focus-visible:ring-danger",
        className,
      )}
      {...rest}
    />
  );
});
