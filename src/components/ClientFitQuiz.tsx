import { useState, type FormEvent } from 'react';
import { QUIZ_QUESTIONS } from '../data/portfolioData';

interface QuizAnswers {
  q1: string;
  q2: string;
  q3: string;
}

interface ClientFitQuizProps {
  onApplyRecommendation: (summaryText: string) => void;
}

const INITIAL_ANSWERS: QuizAnswers = {
  q1: '',
  q2: '',
  q3: '',
};

export function ClientFitQuiz({ onApplyRecommendation }: ClientFitQuizProps) {
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_ANSWERS);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const handleOptionChange = (questionId: 'q1' | 'q2' | 'q3', value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (validationError) {
      setValidationError(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!answers.q1 || !answers.q2 || !answers.q3) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setValidationError(false);
    setSubmitted(false);
  };

  const recommendationText =
    submitted && answers.q1 && answers.q2 && answers.q3
      ? `For your ${answers.q3.toLowerCase()} focused on ${answers.q2.toLowerCase()}, ${answers.q1.toLowerCase()} can help create more organized, responsive, and positive customer interactions.`
      : '';

  const handleContactWithSummary = () => {
    const prefill = `Support Interest: ${answers.q1}\nMain Priority: ${answers.q2}\nBusiness Type: ${answers.q3}\n\nI'd love to discuss how you can support our customer experience.`;
    onApplyRecommendation(prefill);
  };

  return (
    <section
      id="quiz"
      className="py-16 md:py-24 bg-surface-container-low dark:bg-primary transition-colors duration-300"
    >
      <div className="max-w-[1120px] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mx-auto bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline rounded-xl p-6 md:p-10 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display-heading text-[26px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.015em] font-bold text-primary dark:text-surface [text-wrap:balance]">
              Let&apos;s Understand Your Support Needs
            </h2>
            <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
              Answer a few quick questions to explore which type of support may suit your business
              needs.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {QUIZ_QUESTIONS.map((q) => (
                <fieldset key={q.id} className="space-y-3">
                  <legend className="font-display-heading text-[16px] leading-6 font-semibold text-primary dark:text-surface">
                    {q.number}. {q.question}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((option) => {
                      const isSelected = answers[q.id] === option;
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors duration-200 ${
                            isSelected
                              ? 'border-secondary dark:border-secondary-fixed bg-secondary-container/20 dark:bg-secondary/15'
                              : 'border-outline-variant dark:border-outline hover:border-secondary dark:hover:border-secondary-fixed'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            value={option}
                            checked={isSelected}
                            onChange={() => handleOptionChange(q.id, option)}
                            className="w-5 h-5 accent-secondary text-secondary focus:ring-secondary border-outline-variant shrink-0"
                          />
                          <span className="text-[15px] leading-6 font-normal text-on-surface dark:text-surface">
                            {option}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              {validationError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-error-container text-on-error-container text-[14px] leading-5 font-semibold"
                >
                  Please select one option for each of the three questions to view your summary.
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:bg-on-secondary-container transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  View Support Summary
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6 pt-2" aria-live="polite">
              <div className="p-6 rounded-xl bg-surface-container-low dark:bg-primary border border-secondary dark:border-secondary-fixed space-y-4">
                <h3 className="font-display-heading text-[20px] leading-[28px] font-semibold text-primary dark:text-surface">
                  Your Support Needs Summary
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                  <div className="p-3 rounded-lg bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline">
                    <dt className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-surface-variant dark:text-on-primary-container">
                      Support Category
                    </dt>
                    <dd className="text-[16px] leading-6 font-semibold text-primary dark:text-surface mt-1">
                      {answers.q1}
                    </dd>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline">
                    <dt className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-surface-variant dark:text-on-primary-container">
                      Main Priority
                    </dt>
                    <dd className="text-[16px] leading-6 font-semibold text-primary dark:text-surface mt-1">
                      {answers.q2}
                    </dd>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-lowest dark:bg-primary-container border border-outline-variant dark:border-outline">
                    <dt className="text-[12px] leading-4 tracking-[0.04em] font-medium text-on-surface-variant dark:text-on-primary-container">
                      Business Type
                    </dt>
                    <dd className="text-[16px] leading-6 font-semibold text-primary dark:text-surface mt-1">
                      {answers.q3}
                    </dd>
                  </div>
                </dl>
                <p className="text-[16px] leading-[26px] font-normal text-on-surface-variant dark:text-on-primary-container">
                  {recommendationText}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center bg-transparent border border-primary dark:border-surface text-primary dark:text-surface text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:border-secondary hover:text-secondary dark:hover:border-secondary-fixed dark:hover:text-secondary-fixed transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  Start Again
                </button>
                <a
                  href="#contact"
                  onClick={handleContactWithSummary}
                  className="inline-flex items-center justify-center bg-secondary text-on-secondary text-[14px] leading-5 tracking-[0.02em] font-semibold px-6 py-3 rounded-lg hover:bg-on-secondary-container transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  Contact Me
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
