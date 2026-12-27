import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "section" | "article" | "div" | "li";
  interactive?: boolean;
};

export default function GlassCard({ children, className = "", as: Tag = "article", interactive = false }: Props) {
  return (
    <Tag data-reveal data-light={interactive ? "" : undefined}
      className={`glass relative ${interactive ? "illuminate" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
