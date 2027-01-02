import React from "react";
import { cn } from "@/lib/cn";

interface Props {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "primary" | "secondary" | "white";
  weight?: "regular" | "semibold" | "bold";
  children: React.ReactNode;
  className?: string;
}
export default function Title({
  variant = "primary",
  size = "xl",
  children,
  className = "font-bold",
}: Props) {
  const variants = {
    primary: "ds-text",
    secondary: "ds-text-main",
    white: "ds-text-white ",
  };
  const sizes = {
    sm: "text-base",
    md: "text-md",
    lg: "text-lg",
    xl: "text-7xl",
  };
  return (
    <h2 className={cn(variants[variant], sizes[size], className)}>
      {children}
    </h2>
  );
}
