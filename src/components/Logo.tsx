import { Brain } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center font-bold tracking-tight ${className}`}
      aria-label="نفسي Nafsyapp"
      dir="ltr"
    >
      <span style={{ color: "#7A9E7E" }}>N</span>
      <Brain className="mx-0.5 h-[0.85em] w-[0.85em]" style={{ color: "#7A9E7E" }} strokeWidth={2.2} />
      <span style={{ color: "#9B8FC4" }}>f</span>
      <span style={{ color: "#C97B84" }}>sy</span>
    </div>
  );
}
