import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", ...props }, ref) => (
    <button
      ref={ref}
      className={[
        "inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-transform active:scale-[0.98]",
        variant === "primary"
          ? "bg-[#7C3AED] text-white hover:bg-[#6D28D9]"
          : "border bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
        className,
      ].join(" ")}
      {...props}
    />
  ),
);

Button.displayName = "Button";
