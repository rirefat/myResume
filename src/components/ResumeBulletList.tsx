import type { ReactNode } from "react";

interface ResumeBulletListProps {
  items: ReactNode[];
  className?: string;
}

export function ResumeBulletList({
  items,
  className = "",
}: ResumeBulletListProps) {
  return (
    <ul className={`resume-bullet-list ${className}`.trim()}>
      {items.map((item, index) => (
        <li key={index} className="resume-bullet-item">
          {item}
        </li>
      ))}
    </ul>
  );
}
