"use client";

import { useState } from "react";

export type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
};

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    questions.map(() => null)
  );
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a, i) => a === questions[i].answer).length;

  return (
    <div>
      <div className="space-y-4">
        {questions.map((x, i) => {
          const picked = answers[i];
          return (
            <div
              key={x.q}
              className="rounded-xl border border-border bg-panel p-5"
            >
              <p className="text-sm font-semibold text-white">
                <span className="mr-2 text-accent">{i + 1}.</span>
                {x.q}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {x.options.map((o, j) => {
                  let cls =
                    "border border-border bg-panel2 text-slate-300 hover:border-accent/50";
                  if (picked !== null) {
                    if (j === x.answer)
                      cls =
                        "border border-ok/50 bg-ok/15 text-ok font-medium";
                    else if (j === picked)
                      cls =
                        "border border-danger/50 bg-danger/15 text-danger";
                    else cls = "border border-border bg-panel2 text-muted opacity-60";
                  }
                  return (
                    <button
                      key={o}
                      disabled={picked !== null}
                      onClick={() =>
                        setAnswers((prev) =>
                          prev.map((v, k) => (k === i ? j : v))
                        )
                      }
                      className={`rounded-full px-4 py-1.5 text-sm transition-colors ${cls}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-panel2 px-5 py-4">
        <p className="text-sm text-slate-300">
          {answered < questions.length
            ? `${answered}/${questions.length} answered`
            : `Score: ${score}/${questions.length}`}
          {answered === questions.length && score === questions.length && (
            <span className="ml-2 text-ok">🏆 Perfect score!</span>
          )}
        </p>
        <button
          onClick={() => setAnswers(questions.map(() => null))}
          className="rounded-full border border-border bg-panel px-4 py-1.5 text-sm text-slate-300 transition-colors hover:border-accent/50 hover:text-accent"
        >
          Reset quiz
        </button>
      </div>
    </div>
  );
}
