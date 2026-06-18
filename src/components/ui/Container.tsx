import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, maxWidth = "xl", ...props }, ref) => {
    const maxWidthClasses = {
      sm: "max-w-2xl",
      md: "max-w-4xl",
      lg: "max-w-5xl",
      xl: "max-w-6xl",
      "2xl": "max-w-7xl",
      full: "w-full",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative mx-auto px-3 sm:px-4 lg:px-6",
          maxWidthClasses[maxWidth],
          className
        )}
        {...props}
      />
    );
  }
);

Container.displayName = "Container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "default" | "dark" | "transparent";
  spacing?: "sm" | "md" | "lg" | "xl";
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  (
    { className, variant = "default", spacing = "md", ...props },
    ref
  ) => {
    const variantClasses = {
      default: "bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300",
      dark: "bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors duration-300",
      transparent: "bg-transparent",
    };

    const spacingClasses = {
      sm: "py-4 md:py-6",
      md: "py-6 md:py-10",
      lg: "py-10 md:py-14",
      xl: "py-14 md:py-20",
    };

    return (
      <section
        ref={ref}
        className={cn(
          variantClasses[variant],
          spacingClasses[spacing],
          className
        )}
        {...props}
      />
    );
  }
);

Section.displayName = "Section";

export { Container, Section };
