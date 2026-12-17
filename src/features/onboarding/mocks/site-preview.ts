export const previewSite = {
  bio: "Yoga teacher & wellness coach · slow living advocate. Sharing what's helping me build a life that feels good, one mindful step at a time.",
  highlights: ["Yoga", "Recipes", "Studio", "Q&A", "Travel"],
  filters: ["All", "Members Only", "Public"],
  event: { title: "Live Q&A: Building a Slow Morning Routine", date: "Sun, Aug 24 · 7:00 PM" },
  plans: [
    { name: "Community", price: 199, perks: "Community posts & Lives" },
    { name: "Inner Circle", price: 599, perks: "Everything + 1:1 access" },
  ],
  posts: [
    {
      id: 1,
      age: "1h ago",
      pinned: true,
      layout: "mosaic",
      caption: "Sunday market haul + what's in my studio bag this week",
    },
    {
      id: 2,
      age: "2h ago",
      caption:
        "Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies, rest is a practice not a reward, and the…",
    },
    { id: 3, age: "5h ago", layout: "trio", caption: "Studio shoot" },
  ],
} as const;
