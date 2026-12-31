/** The rules for a letter, used by the form and by the server. */
export type Letter = { name: string; email: string; subject: string; message: string };
export type Problems = Partial<Record<keyof Letter, string>>;

export const limits = { name: 100, email: 200, subject: 150, message: 5000 };

export function check(letter: Letter): Problems {
  const problems: Problems = {};
  if (!letter.name.trim()) problems.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(letter.email.trim())) problems.email = "Please add an email address I can reply to.";
  if (!letter.subject.trim()) problems.subject = "Please add a subject.";
  if (letter.message.trim().length < 10) problems.message = "Please write a few words, so I know how to help.";
  for (const key of Object.keys(limits) as (keyof Letter)[]) if (letter[key].length > limits[key]) problems[key] = `Please keep this under ${limits[key]} characters.`;
  return problems;
}
