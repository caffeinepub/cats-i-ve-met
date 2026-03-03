import { motion } from "motion/react";
import {
  PERSONALITIES,
  PERSONALITY_BADGE_CLASS,
  PERSONALITY_EMOJI,
} from "../types/cats";
import type { Personality } from "../types/cats";

type FilterValue = Personality | "All";

type Props = {
  active: FilterValue;
  onSelect: (value: FilterValue) => void;
  counts: Record<Personality, number>;
  totalCount: number;
};

export function FilterBar({ active, onSelect, counts, totalCount }: Props) {
  return (
    <div className="mb-5 -mx-1">
      <div className="flex gap-2 overflow-x-auto pb-2 px-1 scrollbar-none">
        {/* All chip */}
        <FilterChip
          label="All"
          emoji="🐱"
          count={totalCount}
          isActive={active === "All"}
          dataOcid="cats.filter_all_tab"
          onClick={() => onSelect("All")}
          badgeClass="chip-inactive"
        />

        {/* Per-personality chips */}
        {PERSONALITIES.map((p) => (
          <FilterChip
            key={p}
            label={p}
            emoji={PERSONALITY_EMOJI[p]}
            count={counts[p]}
            isActive={active === p}
            dataOcid={`cats.filter_${p.toLowerCase()}_tab`}
            onClick={() => onSelect(p)}
            badgeClass={PERSONALITY_BADGE_CLASS[p]}
          />
        ))}
      </div>
    </div>
  );
}

type ChipProps = {
  label: string;
  emoji: string;
  count: number;
  isActive: boolean;
  dataOcid: string;
  onClick: () => void;
  badgeClass: string;
};

function FilterChip({
  label,
  emoji,
  count,
  isActive,
  dataOcid,
  onClick,
  badgeClass,
}: ChipProps) {
  return (
    <motion.button
      data-ocid={dataOcid}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className={[
        "relative flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-full text-sm font-medium font-body transition-all duration-200 whitespace-nowrap",
        isActive
          ? "chip-active shadow-card ring-2 ring-primary/20"
          : "chip-inactive hover:bg-secondary/80",
      ].join(" ")}
      aria-pressed={isActive}
    >
      <span className="text-base leading-none">{emoji}</span>
      <span>{label}</span>
      {count > 0 && (
        <span
          className={[
            "text-[10px] font-semibold px-1.5 py-0.5 rounded-full leading-none min-w-[18px] text-center",
            isActive
              ? "bg-primary-foreground/20 text-primary-foreground"
              : badgeClass,
          ].join(" ")}
        >
          {count}
        </span>
      )}
    </motion.button>
  );
}
