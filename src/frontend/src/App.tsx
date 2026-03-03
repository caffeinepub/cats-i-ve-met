import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CatCard } from "./components/CatCard";
import { CatForm } from "./components/CatForm";
import { EmptyState } from "./components/EmptyState";
import { FilterBar } from "./components/FilterBar";
import { SAMPLE_CATS } from "./data/sampleCats";
import { useCats } from "./hooks/useCats";
import { PERSONALITIES } from "./types/cats";
import type { Personality } from "./types/cats";

const STORAGE_KEY = "cats-ive-met";

// Seed runs synchronously before any hook reads from storage
function seedIfEmpty() {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing || existing === "[]") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_CATS));
    }
  } catch {
    // localStorage unavailable — fine, app still works
  }
}

seedIfEmpty();

export default function App() {
  const { cats, addCat, deleteCat, getFilteredCats, getCountByPersonality } =
    useCats();
  const [filter, setFilter] = useState<Personality | "All">("All");

  const filtered = getFilteredCats(filter);
  const counts = Object.fromEntries(
    PERSONALITIES.map((p) => [p, getCountByPersonality(p)]),
  ) as Record<Personality, number>;

  return (
    <div className="min-h-screen bg-background">
      {/* Subtle background texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, oklch(0.60 0.14 40) 0%, transparent 55%),
            radial-gradient(circle at 80% 80%, oklch(0.90 0.05 70) 0%, transparent 55%)`,
        }}
      />

      <div className="relative max-w-[480px] mx-auto px-4 pt-6 pb-16">
        {/* ── Header ──────────────────────────────── */}
        <header className="mb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Large decorative paw with warm glow behind it */}
            <div className="relative inline-flex items-center justify-center mb-3">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-30"
                style={{ background: "oklch(0.60 0.14 40)" }}
              />
              <span className="relative text-5xl leading-none select-none">
                🐾
              </span>
            </div>

            <h1
              className="font-display font-extrabold text-foreground leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2rem, 8vw, 2.6rem)" }}
            >
              Cats I've Met
            </h1>

            {/* Wavy underline accent */}
            <div className="flex justify-center mt-2 mb-3">
              <svg
                width="80"
                height="8"
                viewBox="0 0 80 8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 5 Q12 1 22 5 Q32 9 42 5 Q52 1 62 5 Q72 9 78 5"
                  stroke="oklch(0.60 0.14 40)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.55"
                />
              </svg>
            </div>

            <p className="text-muted-foreground text-[13px] font-body tracking-wide uppercase letter-spacing-widest">
              a diary of every feline crossing your path
            </p>
          </motion.div>
        </header>

        {/* ── Add Cat Form ─────────────────────────── */}
        <CatForm onAdd={addCat} />

        {/* ── Filter Bar ──────────────────────────── */}
        <FilterBar
          active={filter}
          onSelect={setFilter}
          counts={counts}
          totalCount={cats.length}
        />

        {/* ── Cat Diary Cards ──────────────────────── */}
        <main>
          {filtered.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <motion.div
              data-ocid="cats.list"
              className="flex flex-col gap-4"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((cat, idx) => (
                  <CatCard
                    key={cat.id}
                    entry={cat}
                    index={idx + 1}
                    onDelete={deleteCat}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </main>

        {/* ── Footer ──────────────────────────────── */}
        <footer className="mt-12 text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()}. <span>Built with </span>
            <span className="text-primary">♥</span>
            <span> using </span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
