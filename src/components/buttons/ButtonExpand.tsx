import React from "react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ButtonExpandProps {
  text?: string;
  children?: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
}

const ButtonExpand = ({
  text,
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
  type = "button",
  disabled = false,
  icon,
}: ButtonExpandProps) => {
  const content = children ?? text ?? "Get started";
  const isPrimary = variant === "primary";

  const outerClasses = cn(
    "group relative inline-flex items-center justify-between gap-3 min-w-0 w-fit max-w-full py-1 pl-5 pr-1 text-[length:var(--text-small)] rounded-[var(--radius-button,0.625rem)] cursor-pointer overflow-hidden transition-all duration-300 select-none",
    isPrimary
      ? "bg-primary text-primary-foreground border border-primary"
      : "bg-secondary text-secondary-foreground border border-foreground/10",
    disabled && "opacity-60 cursor-not-allowed pointer-events-none",
    className
  );

  const textClasses = cn(
    "relative z-10 flex-1 truncate transition-colors duration-500 ease-out font-medium",
    isPrimary
      ? "text-primary-foreground group-hover:text-secondary-foreground"
      : "text-secondary-foreground group-hover:text-primary-foreground"
  );

  const iconClasses = cn(
    "relative z-10 flex items-center justify-center size-8 rounded-[calc(var(--radius-button,0.625rem)-4px)] shrink-0 transition-colors duration-500",
    isPrimary
      ? "bg-secondary text-secondary-foreground"
      : "bg-primary text-primary-foreground"
  );

  const expandBgClasses = cn(
    "h-full w-full rounded-[calc(var(--radius-button,0.625rem)-2px)] -translate-x-[calc(-100%+2rem)] transition-transform duration-500 ease-out group-hover:translate-x-0",
    isPrimary
      ? "bg-secondary text-secondary-foreground"
      : "bg-primary text-primary-foreground"
  );

  const innerContent = (
    <>
      <span className={textClasses}>{content}</span>
      <div className={iconClasses}>
        {icon ?? <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />}
      </div>
      <div className="absolute inset-0.5 z-0 overflow-hidden rounded-[calc(var(--radius-button,0.625rem)-2px)] pointer-events-none">
        <div className={expandBgClasses} />
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={outerClasses}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={outerClasses}>
      {innerContent}
    </button>
  );
};

export default ButtonExpand;
