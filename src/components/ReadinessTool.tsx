import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Info } from "@phosphor-icons/react";

const QUESTIONS = [
  { id: 1, text: "Do you have up-to-date bookkeeping?", weight: 20 },
  { id: 2, text: "Are you confident in your tax compliance?", weight: 20 },
  { id: 3, text: "Do you have clear financial reporting for decision making?", weight: 20 },
  { id: 4, text: "Are your internal controls audit-ready?", weight: 20 },
  { id: 5, text: "Do you have a clear plan for your business's financial future?", weight: 20 },
];

export function ReadinessTool() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [showResult, setShowResult] = useState(false);

  const score = Object.values(answers).filter(Boolean).length * 20;

  const handleToggle = (id: number) => {
    setAnswers(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative background circle */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold uppercase tracking-[0.3em] text-sm mb-4 block shadow-primary/20"
            >
              Self-Assessment Tool
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight"
            >
              Are Your Finances Ready for Growth?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-white/60 mb-10 leading-relaxed"
            >
              Use our quick readiness estimator to see where you stand. Identifying gaps in your accounting is the first step toward financial security and operational clarity.
            </motion.p>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <Info size={24} className="text-accent font-bold flex-shrink-0" />
              <p className="text-sm text-white/80">
                This tool provides a general assessment based on common best practices for small businesses and nonprofits.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 md:p-12 text-primary shadow-2xl relative"
            >
              {!showResult ? (
                <>
                  <h3 className="text-2xl font-display font-bold mb-8">Quick Readiness Check</h3>
                  <div className="space-y-4 mb-10">
                    {QUESTIONS.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => handleToggle(q.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                          answers[q.id]
                            ? "border-accent bg-accent/5"
                            : "border-primary/10 hover:border-accent/30"
                        }`}
                      >
                        <span className="font-medium text-primary/80 pr-4">{q.text}</span>
                        <div
                          className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                            answers[q.id] ? "bg-accent border-accent" : "border-primary/20"
                          }`}
                        >
                          {answers[q.id] && <Check weight="bold" className="text-primary" size={14} />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <Button
                    onClick={() => setShowResult(true)}
                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-14 rounded-xl text-lg"
                  >
                    Calculate Results
                  </Button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <div className="relative inline-block mb-8">
                    <svg className="w-40 h-40 transform -rotate-90">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-primary/10"
                      />
                      <motion.circle
                        cx="80"
                        cy="80"
                        r="70"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={440}
                        initial={{ strokeDashoffset: 440 }}
                        animate={{ strokeDashoffset: 440 - (440 * score) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="text-accent font-bold"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-4xl font-bold font-display">{score}%</span>
                      <span className="text-xs uppercase tracking-widest font-bold">Ready</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-bold mb-4">
                    {score === 100 
                      ? "Your finances look solid!" 
                      : score >= 60 
                      ? "You're on the right track." 
                      : "There's room for improvement."}
                  </h3>
                  <p className="text-primary/60 mb-10 leading-relaxed">
                    {score < 100 
                      ? "It looks like there are some areas where your financial systems could be strengthened. Let's discuss a roadmap to get you to 100%."
                      : "Excellent work! Let's discuss how we can maintain this standard and optimize for even more growth."}
                  </p>
                  <div className="flex flex-col gap-4">
                    <Button
                      onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                      className="bg-accent hover:bg-accent/90 text-primary font-bold h-14 rounded-xl text-lg"
                    >
                      Book a Strategy Session
                    </Button>
                    <button
                      onClick={() => {
                        setShowResult(false);
                        setAnswers({});
                      }}
                      className="text-sm font-bold text-primary/40 hover:text-primary transition-colors"
                    >
                      Retake Quiz
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
