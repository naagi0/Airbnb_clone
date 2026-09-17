"use client";

const OCT_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const NOV_DAYS = Array.from({ length: 30 }, (_, i) => i + 1);
const OCT_START_OFFSET = 4; // Oct 1 2026 is a Thursday -> offset from Sun
const NOV_START_OFFSET = 0; // Nov 1 2026 is a Sunday
const SELECTED_START = 18;
const SELECTED_END = 23;

function MonthGrid({
  label,
  days,
  startOffset,
  highlightMonth,
}: {
  label: string;
  days: number[];
  startOffset: number;
  highlightMonth: boolean;
}) {
  const cells = [...Array(startOffset).fill(null), ...days];
  return (
    <div className="flex-1">
      <p className="text-center font-medium text-sm mb-3">{label}</p>
      <div className="grid grid-cols-7 gap-y-2 text-center text-xs">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="text-textMuted font-medium">{d}</span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={i} />;
          const inRange = highlightMonth && day >= SELECTED_START && day <= SELECTED_END;
          const isEdge = highlightMonth && (day === SELECTED_START || day === SELECTED_END);
          return (
            <button
              key={i}
              className={[
                "h-7 w-7 mx-auto rounded-full text-xs focus-ring",
                isEdge ? "bg-inkDark text-white" : inRange ? "bg-gray-100" : "hover:bg-gray-100",
              ].join(" ")}
              aria-pressed={isEdge}
              aria-label={`${label} ${day}${isEdge ? ", selected" : ""}`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Calendar() {
  return (
    <div className="border-t border-gray-200 pt-6">
      <h3 className="text-xl font-semibold mb-1">5 nights in Candolim</h3>
      <p className="text-textMuted text-sm mb-4">18 Oct 2026 - 23 Oct 2026</p>
      <div className="flex gap-8">
        <MonthGrid label="October 2026" days={OCT_DAYS} startOffset={OCT_START_OFFSET} highlightMonth />
        <MonthGrid label="November 2026" days={NOV_DAYS} startOffset={NOV_START_OFFSET} highlightMonth={false} />
      </div>
      <button className="text-sm underline font-medium mt-4 focus-ring">Clear dates</button>
    </div>
  );
}
