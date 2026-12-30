export const comments = [
    ["Abi Cole", "How did you reach your first customers?", "Pending"],
    ["Ema Ray", "The section about field testing was especially useful.", "Pending"],
    ["Kemi O.", "We tried this in Lagos last week.", "Approved"],
    ["Max K.", "Please contact me for discounts.", "Spam"],
    ["Jo Hill", "This link seems broken.", "Hidden"],
].map(([author, text, status], i) => ({
    id: String(i),
    author,
    text,
    status,
    post: i % 2 ? "From prototype to pilot" : "Lessons from our first year",
    parent: i === 2 ? "Have you run a local pilot?" : "",
}));
