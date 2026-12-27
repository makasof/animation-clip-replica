import { useState, type FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { LogoBadge } from "./Logo";
import { Reveal } from "./Reveal";

const QUESTIONS: { q: string; options: string[] }[] = [
  { q: "What can I help you with?", options: ["UX audit", "Landing page", "Website redesign", "AI MVP", "Ongoing product design", "Something else"] },
  { q: "When would you like to start?", options: ["As soon as possible", "Within a month", "In 2–3 months", "Just exploring"] },
  { q: "How big is the project?", options: ["A few days", "2–4 weeks", "1–3 months", "Ongoing"] },
];

export function ProjectForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const pick = (o: string) => {
    setAnswers((a) => [...a.slice(0, step), o]);
    setStep(step + 1);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) setDone(true);
  };
  const cur = QUESTIONS[step];

  return (
    <section id="start" className="scroll-mt-10 bg-background px-6 pt-28 pb-36">
      <div className="mx-auto grid max-w-[1056px] gap-12 md:grid-cols-[0.82fr_1fr]">
        <Reveal className="flex flex-col">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.15rem)] leading-[1.2] tracking-[-0.035em] text-heading">
            Have a project in mind?
            <br />
            <span className="text-soft">Tell me in 4 quick steps.</span>
          </h2>
          <p className="mt-3 text-[15px] text-soft">No call needed to start.</p>
          <div className="mt-auto flex items-center gap-2.5 pt-16 md:pb-14">
            <LogoBadge size={36} />
            <span className="rounded-full bg-surface px-3.5 py-2 text-[13px] text-heading">
              {done ? (
                "Thanks — talk soon."
              ) : answers[step - 1] ? (
                <span key={step} className="word-in">
                  {answers[step - 1]} — got it.
                </span>
              ) : (
                <span className="flex gap-1 py-1.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1 w-1 rounded-full bg-heading" style={{ animation: `typing 1.2s ${i * 0.18}s infinite` }} />
                  ))}
                </span>
              )}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="flex min-h-[345px] flex-col rounded-[26px] bg-surface p-10 shadow-(--shadow-card)">
            <div key={done ? "done" : step} className="flex flex-1 flex-col">
              {done ? (
                <div className="word-in my-auto text-center">
                  <p className="text-[21px] tracking-[-0.02em] text-heading">Thanks, that’s everything.</p>
                  <p className="mt-2 text-[14px] text-soft">{answers.join(" · ")}</p>
                </div>
              ) : cur ? (
                <>
                  <h3 className="word-in text-center text-[21px] tracking-[-0.02em] text-heading">{cur.q}</h3>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {cur.options.map((o, i) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => pick(o)}
                        className="word-in h-[46px] rounded-full bg-paper text-[14.5px] text-heading transition-all duration-300 hover:-translate-y-0.5 hover:shadow-(--shadow-soft)"
                        style={{ animationDelay: `${0.08 + i * 0.05}s` }}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <form onSubmit={submit} className="word-in flex flex-1 flex-col">
                  <h3 className="text-center text-[21px] tracking-[-0.02em] text-heading">Where can I reach you?</h3>
                  <label htmlFor="lead-email" className="sr-only">
                    Your email
                  </label>
                  <Input
                    id="lead-email"
                    type="email"
                    required
                    maxLength={255}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-7 h-[46px] rounded-full border-0 bg-paper px-6 text-[14.5px] text-heading shadow-none"
                  />
                  <button type="submit" className="mt-3 h-[46px] rounded-full bg-ink text-[14.5px] font-medium text-paper transition-transform duration-300 hover:scale-[1.02]">
                    Send my brief
                  </button>
                </form>
              )}
            </div>
            {!done && (
              <div className="mt-8 flex items-center justify-center gap-3.5">
                {step > 0 && (
                  <button type="button" onClick={() => setStep(step - 1)} aria-label="Previous step" className="text-soft transition-colors hover:text-heading">
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                )}
                <span className="font-mono text-[11.5px] text-soft">{step + 1} of 4</span>
                <span className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={`h-[3px] rounded-full transition-all duration-500 ${i === step ? "w-7 bg-heading" : "w-[18px] bg-line"}`} />
                  ))}
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
