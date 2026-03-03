import type { CatEntry } from "../types/cats";

export const SAMPLE_CATS: CatEntry[] = [
  {
    id: "sample-1",
    name: "Marmalade",
    location: "Notting Hill Garden, London",
    date: "2026-02-28",
    personality: "Friendly",
    notes:
      "Orange tabby who followed me for three whole blocks. Accepted chin scratches without hesitation.",
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: "sample-2",
    name: "Duchess",
    location: "Corner Café on Rue Cler, Paris",
    date: "2026-02-20",
    personality: "Aloof",
    notes:
      "Sat perfectly on the windowsill, refused to acknowledge my existence. A true queen.",
    createdAt: Date.now() - 86400000 * 11,
  },
  {
    id: "sample-3",
    name: "Thunder",
    location: "Bookshop on Allen Street, NYC",
    date: "2026-02-14",
    personality: "Grumpy",
    notes:
      "Shop cat who glared from between the classics shelf. Hissed once, then fell asleep.",
    createdAt: Date.now() - 86400000 * 17,
  },
  {
    id: "sample-4",
    name: "Biscuit",
    location: "Lisbon Tram Stop 28",
    date: "2026-01-30",
    personality: "Cuddly",
    notes:
      "Climbed straight onto my lap and started kneading. Missed my stop because of him. Worth it.",
    createdAt: Date.now() - 86400000 * 32,
  },
  {
    id: "sample-5",
    name: "Pixel",
    location: "Tokyo Neko Café, Shinjuku",
    date: "2026-01-18",
    personality: "Playful",
    notes:
      "Tiny calico who ambushed every dangling phone cable. Absolute chaos gremlin. Loved her.",
    createdAt: Date.now() - 86400000 * 44,
  },
  {
    id: "sample-6",
    name: "Fog",
    location: "Harbour Pier, San Francisco",
    date: "2025-12-27",
    personality: "Shy",
    notes:
      "Watched me from under a bench for 20 minutes before finally coming close enough to sniff my hand.",
    createdAt: Date.now() - 86400000 * 66,
  },
];
