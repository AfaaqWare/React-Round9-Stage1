import { ReactNode } from "react";
import { cn } from "@/lib/cn";
interface Props {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "white" | "outline" | "none";
}
export default function Button({
  children,
  size = "md",
  variant = "primary",
  className = "rounded-md",
}: Props) {
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-5 py-2.5 text-md",
    lg: "px-12 py-8 text-lg",
  };
  const variants = {
    primary: "ds-bg-primary text-white",
    white: "ds-bg-alt ds-text-main ",
    outline: "bg-transparent ds-text-main ds-border-md",
    none: "bg-transparent ds-text",
  };
  return (
    <button className={cn(sizes[size], variants[variant], className)}>
      {children}
    </button>
  );
}
