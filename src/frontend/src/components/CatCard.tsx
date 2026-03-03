import { CalendarDays, MapPin, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import {
  PERSONALITY_BADGE_CLASS,
  PERSONALITY_CARD_ACCENT,
  PERSONALITY_EMOJI,
} from "../types/cats";
import type { CatEntry } from "../types/cats";

type Props = {
  entry: CatEntry;
  index: number;
  onDelete: (id: string) => void;
};

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function CatCard({ entry, index, onDelete }: Props) {
  const badgeClass = PERSONALITY_BADGE_CLASS[entry.personality];
  const accentClass = PERSONALITY_CARD_ACCENT[entry.personality];
  const emoji = PERSONALITY_EMOJI[entry.personality];

  return (
    <motion.article
      data-ocid={`cats.item.${index}`}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -6 }}
      transition={{ duration: 0.26, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={[
        "bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200",
        "pl-5 pr-4 py-4 flex flex-col gap-2.5 overflow-hidden",
        accentClass,
      ].join(" ")}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {/* Name + personality on same visual line */}
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-display font-bold text-[1.15rem] text-foreground leading-snug">
              {emoji} {entry.name}
            </h2>
            <span
              className={[
                "text-[11px] font-semibold font-body px-2.5 py-0.5 rounded-full shrink-0",
                badgeClass,
              ].join(" ")}
            >
              {entry.personality}
            </span>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1.5">
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate max-w-[160px]">{entry.location}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <CalendarDays className="w-3 h-3 shrink-0" />
              <span>{formatDate(entry.date)}</span>
            </div>
          </div>
        </div>

        {/* Delete button */}
        <button
          type="button"
          data-ocid={`cats.delete_button.${index}`}
          onClick={() => onDelete(entry.id)}
          aria-label={`Delete ${entry.name}`}
          className="shrink-0 p-1.5 rounded-lg text-muted-foreground/50 hover:text-destructive hover:bg-destructive/8 transition-colors duration-150 mt-0.5 -mr-0.5"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Notes */}
      {entry.notes && (
        <p className="text-[13px] text-foreground/75 leading-relaxed border-t border-border/60 pt-2.5 font-body italic">
          "{entry.notes}"
        </p>
      )}
    </motion.article>
  );
}
