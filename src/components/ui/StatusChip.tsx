import React from "react";

interface StatusChipProps {
  status: "active" | "optimal" | "testing" | "prototype" | "faulted";
  statusText: string;
  badge?: string;
  className?: string;
}

export default function StatusChip({
  status,
  statusText,
  badge,
  className = "",
}: StatusChipProps) {
  const getColors = () => {
    switch (status) {
      case "active":
      case "optimal":
        return {
          bg: "bg-green-50/80 text-status-success border-green-200",
          led: "bg-status-success led-pulse",
        };
      case "testing":
      case "prototype":
        return {
          bg: "bg-orange-50/80 text-interface-orange border-orange-200",
          led: "bg-interface-orange animate-pulse",
        };
      case "faulted":
        return {
          bg: "bg-red-50/80 text-status-critical border-red-200",
          led: "bg-status-critical led-pulse",
        };
      default:
        return {
          bg: "bg-gray-50 text-gray-400 border-gray-200",
          led: "bg-gray-400",
        };
    }
  };

  const colors = getColors();

  return (
    <div className={`flex items-center justify-between gap-4 w-full ${className}`}>
      <span
        className={`px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold flex items-center gap-1.5 border ${colors.bg}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${colors.led}`}></span>
        {statusText}
      </span>
      {badge && (
        <span className="font-mono text-[10px] text-gray-400 font-bold">
          {badge}
        </span>
      )}
    </div>
  );
}
