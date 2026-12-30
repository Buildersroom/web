export const activity = ["New submission received", "Story moved to review", "New nomination received"].map(
    (text, i) => ({ text, date: Date.now() - i * 7200000 }),
);
