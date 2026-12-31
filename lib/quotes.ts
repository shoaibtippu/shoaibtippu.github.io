/** One quotation faces each chapter number until its page is turned. Every wording was checked against the source named here. */
export type Quote = { text: string; by: string; source: string };

export const quotes: Record<string, Quote> = {
  opening: { text: "The programmer, like the poet, works only slightly removed from pure thought-stuff.", by: "Fred Brooks", source: "The Mythical Man-Month, 1975" },
  about: { text: "Good programmers write code that humans can understand.", by: "Martin Fowler", source: "Refactoring, 1999" },
  experience: { text: "Simplicity does not precede complexity, but follows it.", by: "Alan Perlis", source: "Epigrams on Programming, 1982" },
  skills: { text: "Controlling complexity is the essence of computer programming.", by: "Brian Kernighan and P. J. Plauger", source: "Software Tools, 1976" },
  projects: { text: "Talk is cheap. Show me the code.", by: "Linus Torvalds", source: "Linux kernel mailing list, 2000" },
  process: { text: "Simplicity is prerequisite for reliability.", by: "Edsger W. Dijkstra", source: "EWD 498, 1975" },
  education: { text: "Science is what we understand well enough to explain to a computer.", by: "Donald Knuth", source: "foreword to A = B, 1996" },
  contact: { text: "The best way to predict the future is to invent it.", by: "Alan Kay", source: "a saying of his since 1971" },
};
