import { profile } from "@/lib/cv";

/** A library slip that hands over the CV. */
export default function ResumeSlip() {
  return (
    <div className="max-w-[21rem] border-y border-ink py-4">
      <p className="font-serif text-2xl leading-tight">{profile.name}</p>
      <p className="note">{profile.headline}</p>
      <a href={profile.cv} download={profile.cvName} className="link mt-2 flex min-h-11 items-center">Download my resume (PDF)</a>
    </div>
  );
}
