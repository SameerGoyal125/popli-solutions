import Link from "next/link";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps extends ComponentProps<"a"> {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-deep",
  secondary: "bg-aqua text-white hover:bg-ink",
  outline:
    "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-white",
};

export default function Button({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "press inline-flex items-center justify-center px-7 py-3.5 font-semibold text-sm rounded-button",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
