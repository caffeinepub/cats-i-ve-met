import { motion } from "motion/react";
import type { Personality } from "../types/cats";
import { PERSONALITY_EMOJI } from "../types/cats";

type Props = {
  filter: Personality | "All";
};

export function EmptyState({ filter }: Props) {
  const isFiltered = filter !== "All";

  return (
    <motion.div
      data-ocid="cats.empty_state"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center text-center py-14 px-6"
    >
      <div className="text-6xl mb-4 leading-none select-none">
        {isFiltered ? PERSONALITY_EMOJI[filter] : "🐱"}
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        {isFiltered ? `No ${filter} cats yet` : "No cats logged yet"}
      </h3>
      <p className="text-muted-foreground text-sm font-body max-w-xs leading-relaxed">
        {isFiltered
          ? `You haven't met any ${filter.toLowerCase()} cats. Try a different filter, or go find one! 🐾`
          : "Start your cat diary! Hit the button above to log the first feline you've crossed paths with."}
      </p>
    </motion.div>
  );
}
