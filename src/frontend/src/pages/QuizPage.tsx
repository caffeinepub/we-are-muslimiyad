import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

type QuizState = "start" | "playing" | "finished";

export default function QuizPage() {
  const [state, setState] = useState<QuizState>("start");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const currentQuestion = QUIZ_QUESTIONS[currentQ];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const progress = (currentQ / totalQuestions) * 100;

  const handleStart = () => {
    setState("playing");
    setCurrentQ(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setAnswers([]);
  };

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (answered) return;
      setSelected(optionIndex);
      setAnswered(true);
      const isCorrect = optionIndex === currentQuestion.correct;
      if (isCorrect) setScore((s) => s + 1);
      setAnswers((prev) => [...prev, optionIndex]);
    },
    [answered, currentQuestion],
  );

  const handleNext = useCallback(() => {
    if (currentQ + 1 >= totalQuestions) {
      setState("finished");
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswered(false);
    }
  }, [currentQ, totalQuestions]);

  const getGrade = (s: number, total: number) => {
    const pct = (s / total) * 100;
    if (pct >= 90)
      return {
        grade: "ممتاز",
        hindi: "उत्कृष्ट",
        emoji: "🏆",
        color: "text-yellow-400",
      };
    if (pct >= 75)
      return {
        grade: "بہت اچھا",
        hindi: "बहुत अच्छा",
        emoji: "⭐",
        color: "text-islamic-gold",
      };
    if (pct >= 60)
      return {
        grade: "اچھا",
        hindi: "अच्छा",
        emoji: "👍",
        color: "text-green-400",
      };
    if (pct >= 40)
      return {
        grade: "ٹھیک ہے",
        hindi: "ठीक है",
        emoji: "📚",
        color: "text-blue-400",
      };
    return {
      grade: "مزید پڑھیں",
      hindi: "और पढ़ें",
      emoji: "📖",
      color: "text-orange-400",
    };
  };

  return (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-islamic-green-mid to-background px-5 pt-12 pb-5 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern-overlay opacity-20 pointer-events-none" />
        <h1 className="font-display text-2xl font-bold gold-text mb-1">
          🎯 اسلامی کوئز
        </h1>
        <p className="text-muted-foreground text-sm font-body">इस्लामी क्विज़</p>
      </div>

      <div className="px-4 pt-4">
        {/* Start Screen */}
        <AnimatePresence mode="wait">
          {state === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-8"
              data-ocid="quiz.start.panel"
            >
              <div className="text-7xl mb-6">🎯</div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                اسلامی علم کا امتحان
              </h2>
              <p className="text-muted-foreground font-body mb-2">
                इस्लामी इल्म का इम्तिहान
              </p>
              <div className="bg-card rounded-2xl p-5 border border-border mt-6 mb-8 text-left space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">❓</span>
                  <div>
                    <p className="text-foreground font-semibold font-body">
                      20 सवाल
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      इस्लाम के बारे में
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <p className="text-foreground font-semibold font-body">
                      4 ऑप्शन
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      हर सवाल में
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="text-foreground font-semibold font-body">
                      स्कोर और ग्रेड
                    </p>
                    <p className="text-muted-foreground text-xs font-body">
                      आख़िर में
                    </p>
                  </div>
                </div>
              </div>
              <Button
                data-ocid="quiz.start.primary_button"
                onClick={handleStart}
                className="w-full h-13 text-base font-semibold font-body bg-islamic-gold text-islamic-green-dark hover:bg-islamic-gold-bright rounded-xl"
                size="lg"
              >
                🎯 شروع کریں — शुरू करें
              </Button>
            </motion.div>
          )}

          {/* Playing */}
          {state === "playing" && (
            <motion.div
              key={`question-${currentQ}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              data-ocid="quiz.question.panel"
            >
              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground text-xs font-body">
                    سوال {currentQ + 1} / {totalQuestions}
                  </span>
                  <span className="text-islamic-gold font-semibold text-sm font-body">
                    🏆 {score} پوائنٹ
                  </span>
                </div>
                <Progress value={progress} className="h-2 bg-secondary" />
              </div>

              {/* Question */}
              <div className="bg-card rounded-2xl p-5 border border-border mb-4">
                <p className="text-foreground font-display text-lg leading-relaxed">
                  {currentQuestion.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-4">
                {currentQuestion.options.map((option, i) => {
                  const isSelected = selected === i;
                  const isCorrect = i === currentQuestion.correct;
                  const showResult = answered;

                  let bgClass =
                    "bg-card border-border hover:border-islamic-gold/40";
                  if (showResult && isCorrect)
                    bgClass = "bg-green-900/30 border-green-500/60";
                  else if (showResult && isSelected && !isCorrect)
                    bgClass = "bg-red-900/30 border-red-500/60";

                  return (
                    <motion.button
                      key={option}
                      whileTap={!answered ? { scale: 0.98 } : {}}
                      data-ocid={`quiz.option.${i + 1}.button`}
                      onClick={() => handleAnswer(i)}
                      disabled={answered}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 font-body ${bgClass} ${
                        !answered ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                            showResult && isCorrect
                              ? "bg-green-500 border-green-500 text-white"
                              : showResult && isSelected && !isCorrect
                                ? "bg-red-500 border-red-500 text-white"
                                : isSelected
                                  ? "bg-islamic-gold border-islamic-gold text-islamic-green-dark"
                                  : "border-muted-foreground text-muted-foreground"
                          }`}
                        >
                          {showResult && isCorrect
                            ? "✓"
                            : showResult && isSelected && !isCorrect
                              ? "✗"
                              : String.fromCharCode(65 + i)}
                        </span>
                        <span
                          className={
                            showResult && isCorrect
                              ? "text-green-300"
                              : showResult && isSelected && !isCorrect
                                ? "text-red-300"
                                : "text-foreground"
                          }
                        >
                          {option}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Explanation + Next */}
              <AnimatePresence>
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    <div
                      className={`rounded-xl p-4 border ${
                        selected === currentQuestion.correct
                          ? "bg-green-900/20 border-green-500/30"
                          : "bg-red-900/20 border-red-500/30"
                      }`}
                    >
                      <p className="font-semibold text-sm font-body mb-1">
                        {selected === currentQuestion.correct
                          ? "✅ बिल्कुल सही!"
                          : "❌ ग़लत जवाब"}
                      </p>
                      <p className="text-muted-foreground text-xs font-body">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                    <Button
                      data-ocid="quiz.next.button"
                      onClick={handleNext}
                      className="w-full bg-islamic-gold text-islamic-green-dark hover:bg-islamic-gold-bright font-body"
                    >
                      {currentQ + 1 >= totalQuestions
                        ? "نتائج دیکھیں — नतीजे देखें 🏆"
                        : "اگلا سوال — अगला सवाल →"}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Finished */}
          {state === "finished" && (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              data-ocid="quiz.result.panel"
              className="text-center py-6"
            >
              {(() => {
                const { grade, hindi, emoji, color } = getGrade(
                  score,
                  totalQuestions,
                );
                const pct = Math.round((score / totalQuestions) * 100);
                return (
                  <>
                    <div className="text-7xl mb-4">{emoji}</div>
                    <h2
                      className={`font-display text-3xl font-bold mb-1 ${color}`}
                    >
                      {grade}
                    </h2>
                    <p className={`font-body text-lg mb-6 ${color}`}>{hindi}</p>

                    <div className="bg-card rounded-2xl p-6 border border-border mb-6">
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <p className="text-islamic-gold font-display text-3xl font-bold">
                            {score}
                          </p>
                          <p className="text-muted-foreground text-xs font-body">
                            صحیح
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-destructive font-display text-3xl font-bold">
                            {totalQuestions - score}
                          </p>
                          <p className="text-muted-foreground text-xs font-body">
                            غلط
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-foreground font-display text-3xl font-bold">
                            {pct}%
                          </p>
                          <p className="text-muted-foreground text-xs font-body">
                            اسکور
                          </p>
                        </div>
                      </div>
                      <Progress value={pct} className="h-3 bg-secondary" />
                    </div>

                    {/* Answer review */}
                    <div className="space-y-2 mb-6 text-left">
                      {QUIZ_QUESTIONS.slice(0, Math.min(5, totalQuestions)).map(
                        (q, i) => (
                          <div
                            key={q.id}
                            data-ocid={`quiz.review.item.${i + 1}`}
                            className={`flex items-center gap-2 p-2 rounded-lg text-xs font-body ${
                              answers[i] === q.correct
                                ? "bg-green-900/20 text-green-300"
                                : "bg-red-900/20 text-red-300"
                            }`}
                          >
                            <span>
                              {answers[i] === q.correct ? "✅" : "❌"}
                            </span>
                            <span className="truncate">{q.question}</span>
                          </div>
                        ),
                      )}
                      {totalQuestions > 5 && (
                        <p className="text-muted-foreground text-xs text-center font-body">
                          ...اور {totalQuestions - 5} سوالات
                        </p>
                      )}
                    </div>

                    <Button
                      data-ocid="quiz.replay.button"
                      onClick={handleStart}
                      className="w-full bg-islamic-gold text-islamic-green-dark hover:bg-islamic-gold-bright font-body text-base h-12 rounded-xl"
                    >
                      🔄 دوبارہ کھیلیں — दोबारा खेलें
                    </Button>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
