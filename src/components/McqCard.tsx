import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import type { McqQuestion } from '../data/practice';

const Md = ({ children }: { children: string }) => (
  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
    {children}
  </ReactMarkdown>
);

const LETTERS = 'ABCDEFGH';

/** One multiple-choice question: pick an answer, check it, see the worked explanation. */
export const McqCard = ({ q, number }: { q: McqQuestion; number: number }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = picked === q.answer;

  return (
    <article className="p-6 bg-white border border-gray-200 rounded-xl dark:bg-gray-800 dark:border-gray-700">
      <header className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-blue-600 dark:text-blue-400">Question {number}</h2>
        {!q.reviewed && (
          <span className="px-2 py-0.5 text-xs font-medium text-amber-900 bg-amber-100 rounded dark:bg-amber-900 dark:text-amber-100">
            Draft: not yet reviewed (shown in development only)
          </span>
        )}
      </header>
      <div className="mb-4 prose dark:prose-invert max-w-none">
        <Md>{q.stem}</Md>
      </div>

      <fieldset>
        <legend className="sr-only">Choose an answer</legend>
        <div className="space-y-2">
          {q.choices.map((choice, i) => {
            const state = !checked ? '' : i === q.answer ? 'border-green-600 bg-green-50 dark:bg-green-950' : i === picked ? 'border-red-600 bg-red-50 dark:bg-red-950' : '';
            return (
              <label
                key={i}
                className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer border-gray-200 dark:border-gray-600 ${state}`}
              >
                <input
                  type="radio"
                  name={q.id}
                  value={i}
                  checked={picked === i}
                  disabled={checked}
                  onChange={() => setPicked(i)}
                  className="mt-1"
                />
                <span className="font-semibold">{LETTERS[i]}.</span>
                <span className="prose dark:prose-invert max-w-none [&>p]:m-0">
                  <Md>{choice}</Md>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {!checked ? (
        <button
          type="button"
          disabled={picked === null}
          onClick={() => setChecked(true)}
          className="px-5 py-2 mt-4 font-medium text-white bg-blue-600 rounded-lg disabled:opacity-50 hover:bg-blue-700"
        >
          Check answer
        </button>
      ) : (
        <div className="mt-4" aria-live="polite">
          <p className={`font-semibold ${correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
            {correct ? 'Correct!' : `Not quite. The answer is ${LETTERS[q.answer]}.`}
          </p>
          <div className="mt-2 prose dark:prose-invert max-w-none">
            <Md>{q.explanation}</Md>
          </div>
          <button
            type="button"
            onClick={() => {
              setPicked(null);
              setChecked(false);
            }}
            className="mt-3 text-sm text-blue-600 underline dark:text-blue-400"
          >
            Try again
          </button>
        </div>
      )}
    </article>
  );
};
