export type Note = { slug: string; title: string; date: string; tag: string; excerpt: string; body: string[] };

// PLACEHOLDERS: replace with your real notes.
export const notes: Note[] = [
  { slug: "note-one", title: "Note title one", date: "Date", tag: "Learning", excerpt: "PLACEHOLDER: a short opening line.", body: ["PLACEHOLDER: first paragraph.", "PLACEHOLDER: second paragraph."] },
  { slug: "note-two", title: "Note title two", date: "Date", tag: "AI/ML", excerpt: "PLACEHOLDER: a short opening line.", body: ["PLACEHOLDER: first paragraph."] },
  { slug: "note-three", title: "Note title three", date: "Date", tag: "Lessons", excerpt: "PLACEHOLDER: a short opening line.", body: ["PLACEHOLDER: first paragraph."] },
];

export const getNote = (slug: string) => notes.find((n) => n.slug === slug);