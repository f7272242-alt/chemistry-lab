<div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <span className="text-xs text-cyan-400 font-bold">Question {quizIndex + 1} of {QUIZ_QUESTIONS.length}</span>
              <h3 className="text-sm md:text-base font-bold text-slate-100 leading-relaxed">
                {t(QUIZ_QUESTIONS[quizIndex].qEN, QUIZ_QUESTIONS[quizIndex].qFA)}
              </h3>

              <div className="space-y-2 pt-2">
                {(lang === 'FA' ? QUIZ_QUESTIONS[quizIndex].optsFA : QUIZ_QUESTIONS[quizIndex].optsEN).map((opt, idx) => {
                  const isSelected = quizSelectedOption === idx;
                  const isCorrect = idx === QUIZ_QUESTIONS[quizIndex].correct;
                  let btnStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800";

                  if (quizAnswerChecked) {
                    if (isCorrect) btnStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold";
                    else if (isSelected) btnStyle = "bg-rose-950/80 border-rose-500 text-rose-200";
                  } else if (isSelected) {
                    btnStyle = "bg-cyan-950 border-cyan-400 text-cyan-200 font-bold";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => !quizAnswerChecked && setQuizSelectedOption(idx)}
                      className={`w-full p-3.5 rounded-xl border text-xs text-left transition flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Check Answer Button & Explanation */}
              <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                {!quizAnswerChecked ? (
                  <button
                    onClick={() => {
                      if (quizSelectedOption === null) return;
                      setQuizAnswerChecked(true);
                      if (quizSelectedOption === QUIZ_QUESTIONS[quizIndex].correct) {
                        setQuizScore(s => s + 50);
                        addXP(50, "Quiz Correct Answer");
                      }
                    }}
                    disabled={quizSelectedOption === null}
                    className="w-full md:w-auto px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 text-slate-950 font-bold rounded-xl text-xs transition"
                  >
                    {t("SUBMIT ANSWER", "تایید و بررسی پاسخ")}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setQuizSelectedOption(null);
                      setQuizAnswerChecked(false);
                      setQuizIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length);
                    }}
                    className="w-full md:w-auto px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs transition"
                  >
                    {t("NEXT QUESTION ➔", "سوال بعدی ➔")}
                  </button>
                )}
              </div>

              {quizAnswerChecked && (
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed animate-in fade-in">
                  <strong className="text-cyan-400 block mb-1">{t("Scientific Explanation:", "توضیح علمی:")}</strong>
                  {t(QUIZ_QUESTIONS[quizIndex].expEN, QUIZ_QUESTIONS[quizIndex].expFA)}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PERSONAL LAB NOTEBOOK LOGS */}
        {/* ========================================================================= */}
        <section className="bg-[#111827] p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>{t("Personal Laboratory Experiment Notebook", "دفترچه ثبت آزمایش‌های شخصی")}</span>
            </h3>
            <span className="text-xs text-slate-500">{labLogs.length} {t("Entries Logged", "مورد ثبت شده")}</span>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {labLogs.map(log => (
              <div key={log.id} className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs flex justify-between items-start gap-4">
                <div>
                  <strong className="text-slate-200 font-bold block">{log.title}</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">{log.details}</p>
                </div>
                <span className="text-[10px] text-cyan-400 font-mono shrink-0">{log.date}</span>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#0b0f19] py-4 text-center text-xs text-slate-500">
        <p>{t("Chemistry Lab: Atom to Molecule • Built for Scientific Exploration", "آزمایشگاه شیمی: از اتم تا مولکول • طراحی شده برای کاوش علمی")}</p>
      </footer>

    </div>
  );
}
