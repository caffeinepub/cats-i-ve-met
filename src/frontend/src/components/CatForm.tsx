import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, ChevronUp, PlusCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PERSONALITIES, PERSONALITY_EMOJI } from "../types/cats";
import type { Personality } from "../types/cats";

type FormValues = {
  name: string;
  location: string;
  date: string;
  personality: Personality | "";
  notes: string;
};

const today = () => new Date().toISOString().split("T")[0];

const emptyForm = (): FormValues => ({
  name: "",
  location: "",
  date: today(),
  personality: "",
  notes: "",
});

type Props = {
  onAdd: (entry: {
    name: string;
    location: string;
    date: string;
    personality: Personality;
    notes: string;
  }) => void;
};

export function CatForm({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.location.trim()) next.location = "Location is required";
    if (!form.date) next.date = "Date is required";
    if (!form.personality) next.personality = "Personality is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({
      name: form.name.trim(),
      location: form.location.trim(),
      date: form.date,
      personality: form.personality as Personality,
      notes: form.notes.trim(),
    });
    setForm(emptyForm());
    setErrors({});
    setOpen(false);
  };

  const field = (key: keyof FormValues, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <div className="mb-5">
      <button
        type="button"
        data-ocid="cats.form_toggle_button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-primary text-primary-foreground font-display font-semibold text-base shadow-card transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <PlusCircle className="w-5 h-5" />
          Log a new cat
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 opacity-80" />
        ) : (
          <ChevronDown className="w-4 h-4 opacity-80" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <form
              onSubmit={handleSubmit}
              className="mt-3 bg-card rounded-2xl shadow-card px-5 py-6 flex flex-col gap-4"
              noValidate
            >
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="cat-name"
                  className="font-body font-medium text-sm"
                >
                  Cat's name <span className="text-primary">*</span>
                </Label>
                <Input
                  id="cat-name"
                  data-ocid="cats.name_input"
                  placeholder="e.g. Marmalade"
                  value={form.name}
                  onChange={(e) => field("name", e.target.value)}
                  className="rounded-xl border-border bg-background"
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <span id="name-error" className="text-destructive text-xs">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Location */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="cat-location"
                  className="font-body font-medium text-sm"
                >
                  Where you met <span className="text-primary">*</span>
                </Label>
                <Input
                  id="cat-location"
                  data-ocid="cats.location_input"
                  placeholder="e.g. Corner café on Rue Cler"
                  value={form.location}
                  onChange={(e) => field("location", e.target.value)}
                  className="rounded-xl border-border bg-background"
                  aria-describedby={
                    errors.location ? "location-error" : undefined
                  }
                />
                {errors.location && (
                  <span
                    id="location-error"
                    className="text-destructive text-xs"
                  >
                    {errors.location}
                  </span>
                )}
              </div>

              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="cat-date"
                  className="font-body font-medium text-sm"
                >
                  Date <span className="text-primary">*</span>
                </Label>
                <Input
                  id="cat-date"
                  data-ocid="cats.date_input"
                  type="date"
                  value={form.date}
                  onChange={(e) => field("date", e.target.value)}
                  className="rounded-xl border-border bg-background"
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
                {errors.date && (
                  <span id="date-error" className="text-destructive text-xs">
                    {errors.date}
                  </span>
                )}
              </div>

              {/* Personality */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="cat-personality"
                  className="font-body font-medium text-sm"
                >
                  Personality <span className="text-primary">*</span>
                </Label>
                <Select
                  value={form.personality}
                  onValueChange={(v) => field("personality", v)}
                >
                  <SelectTrigger
                    id="cat-personality"
                    data-ocid="cats.personality_select"
                    className="rounded-xl border-border bg-background"
                  >
                    <SelectValue placeholder="Pick a vibe…" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {PERSONALITIES.map((p) => (
                      <SelectItem key={p} value={p}>
                        {PERSONALITY_EMOJI[p]} {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.personality && (
                  <span className="text-destructive text-xs">
                    {errors.personality}
                  </span>
                )}
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="cat-notes"
                  className="font-body font-medium text-sm"
                >
                  Notes{" "}
                  <span className="text-muted-foreground text-xs font-normal">
                    (optional)
                  </span>
                </Label>
                <Textarea
                  id="cat-notes"
                  data-ocid="cats.notes_textarea"
                  placeholder="Any fun details about this cat encounter…"
                  value={form.notes}
                  onChange={(e) => field("notes", e.target.value)}
                  className="rounded-xl border-border bg-background resize-none min-h-[80px]"
                  rows={3}
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                data-ocid="cats.submit_button"
                className="w-full rounded-xl bg-primary text-primary-foreground font-display font-semibold h-11 mt-1 hover:opacity-90 transition-opacity"
              >
                🐾 Log this cat
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
