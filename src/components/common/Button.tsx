import * as React from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--color-brand-primary)] text-[var(--color-text-on-brand)] border border-transparent",
    "hover:bg-[var(--color-brand-primary-hover)] hover:shadow-sm",
    "active:bg-[var(--color-green-900)] active:scale-[0.98]",
  ].join(" "),
  secondary: [
    "bg-[var(--color-brand-tint)] text-[var(--color-brand-primary)] border border-[var(--color-brand-primary)]",
    "hover:bg-[var(--color-brand-subtle)] hover:text-[var(--color-brand-primary-hover)] hover:border-[var(--color-brand-primary-hover)] hover:shadow-sm",
    "active:bg-[var(--color-green-200)] active:text-[var(--color-green-900)] active:scale-[0.98]",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[36px] px-3.5 py-1.5 text-xs",
  md: "min-h-[44px] px-[18px] py-2.5 text-sm",
  lg: "min-h-[48px] px-6 py-3 text-base",
};

/**
 * Shared interactive Button component for KIT School System.
 * Supports Default, Hover, and Click/Active states aligned with Figma `Button` variants.
 */
export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-semibold",
        "cursor-pointer select-none transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--color-brand-accent)]/40",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}
